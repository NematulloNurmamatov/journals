"use client";

import { getToken, type Messaging } from "firebase/messaging";
import { getFirebaseVapidKey } from "@/lib/firebase/config";

/**
 * FCM token ni oladi — retry bilan.
 * Service worker registration tayyor bo'lishi kerak.
 */
export async function requestFcmToken(
  messaging: Messaging,
  swRegistration: ServiceWorkerRegistration,
): Promise<string> {
  const vapidKey = getFirebaseVapidKey();
  if (!vapidKey) throw new Error("Firebase VAPID key is not configured");

  // Kichik kutish — SW to'liq tayyor bo'lishi uchun
  await new Promise((r) => setTimeout(r, 300));

  let lastError: unknown;

  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      // pushManager mavjudligini tekshirish
      if (!swRegistration.pushManager) {
        const fresh = await navigator.serviceWorker.getRegistration("/");
        if (!fresh?.pushManager) throw new Error("PushManager not available");
        swRegistration = fresh;
      }

      const token = await getToken(messaging, {
        vapidKey,
        serviceWorkerRegistration: swRegistration,
      }).catch((err: unknown) => {
        // pushManager xatosi bo'lsa — SWsiz qayta urinish
        const msg = err instanceof Error ? err.message : String(err);
        if (msg.includes("pushManager") || msg.includes("Cannot read properties")) {
          return getToken(messaging, { vapidKey });
        }
        throw err;
      });

      if (token) return token;
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message : String(err);

      // Qayta urinish mumkin bo'lgan xatolar
      const retryable =
        msg.includes("pushManager") ||
        msg.includes("Cannot read properties") ||
        msg.includes("undefined");

      if (!retryable) throw err;

      // Exponential backoff
      await new Promise((r) => setTimeout(r, 1000 * (attempt + 1)));
      await navigator.serviceWorker.ready;
      const retry = await navigator.serviceWorker.getRegistration("/");
      if (retry?.pushManager) swRegistration = retry;
    }
  }

  throw lastError || new Error("Failed to get FCM token after retries");
}
