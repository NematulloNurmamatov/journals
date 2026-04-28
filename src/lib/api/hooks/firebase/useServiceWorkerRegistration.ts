"use client";

/** Service worker ni ro'yxatdan o'tkazadi va pushManager tayyor bo'lguncha kutadi. */
export async function registerAndWaitForServiceWorker(): Promise<ServiceWorkerRegistration> {
  let registration = await navigator.serviceWorker.getRegistration();

  if (!registration) {
    registration = await navigator.serviceWorker.register("/firebase-messaging-sw.js", {
      scope: "/",
    });

    // Yangi SW o'rnatilguncha kutish
    await new Promise<void>((resolve) => {
      if (registration!.installing) {
        registration!.installing.addEventListener("statechange", function () {
          if (this.state === "installed" || this.state === "activated") resolve();
        });
      } else {
        resolve();
      }
    });
  }

  const readyRegistration = await navigator.serviceWorker.ready;

  // Faollashtirilguncha kutish
  if (readyRegistration.active?.state !== "activated") {
    await new Promise<void>((resolve) => {
      const sw = readyRegistration.installing || readyRegistration.waiting;
      if (sw) {
        sw.addEventListener("statechange", function () {
          if (this.state === "activated") resolve();
        });
        if (readyRegistration.waiting) readyRegistration.update();
      } else {
        resolve();
      }
    });
  }

  let swRegistration =
    (await navigator.serviceWorker.getRegistration("/")) || readyRegistration || registration;

  // Kutayotgan SW bo'lsa — o'tkazib yuborish
  if (swRegistration.active?.state !== "activated" && swRegistration.waiting) {
    swRegistration.waiting.postMessage({ type: "SKIP_WAITING" });
    await new Promise((r) => setTimeout(r, 1000));
    swRegistration = (await navigator.serviceWorker.getRegistration("/")) || swRegistration;
  }

  // PushManager tayyor bo'lguncha kutish (exponential backoff)
  let delay = 250;
  for (let attempt = 0; attempt < 10; attempt++) {
    const current = await navigator.serviceWorker.getRegistration("/");
    if (current?.active?.state === "activated" && current.pushManager) {
      return current;
    }
    await new Promise((r) => setTimeout(r, delay));
    delay = Math.min(delay * 2, 4000);
  }

  if (!swRegistration.pushManager) {
    throw new Error("PushManager is not available after waiting");
  }

  return swRegistration;
}
