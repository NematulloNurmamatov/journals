import { notificationService } from "@/lib/api/services/notification.service";
import { TokenService } from "@/utils/storage";

export async function revokeFcmOnLogout(): Promise<void> {
  const fcm = TokenService.getFcmToken();
  const access = TokenService.getToken();
  if (fcm && access) {
    try {
      await notificationService.deleteToken(fcm);
    } catch {}
  }
  TokenService.removeFcmToken();
  TokenService.removeNotificationPermission();
}
