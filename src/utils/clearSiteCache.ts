/**
 * Service worker'larni ro'yxatdan chiqaradi, Cache Storage ni tozalaydi va
 * sahifani qayta yuklaydi.
 *
 * Foydalanuvchi eskirgan build'da qolib ketganda kerak bo'ladi (eski chunk'lar,
 * keshlangan assetlar) — "deploydan keyin sahifa yangilanmayapti" holatining
 * odatiy sababi shu.
 */
export async function clearSiteCacheAndReload(): Promise<void> {
  if (typeof window === "undefined") {
    return;
  }

  try {
    if ("serviceWorker" in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(registrations.map((registration) => registration.unregister()));
    }
  } catch (error) {
    console.warn("Failed to unregister service workers:", error);
  }

  try {
    if (typeof caches !== "undefined") {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
    }
  } catch (error) {
    console.warn("Failed to clear caches:", error);
  }

  window.location.reload();
}
