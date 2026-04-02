import { TOKEN, REFRESH_TOKEN, FCM_TOKEN } from "@/constants";

const ACCESS_TOKEN_KEY = TOKEN;
const REFRESH_TOKEN_KEY = REFRESH_TOKEN;
const FCM_TOKEN_KEY = FCM_TOKEN;
const NOTIFICATION_PERMISSION_KEY = "notification_permission";

const safeGet = (key: string): string | null => {
  try {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

const safeSet = (key: string, value: string): void => {
  try {
    if (typeof window === "undefined") return;
    localStorage.setItem(key, value);
  } catch {}
};

const safeRemove = (key: string): void => {
  try {
    if (typeof window === "undefined") return;
    localStorage.removeItem(key);
  } catch {}
};

export const TokenService = {
  getToken: (): string | null => {
    return safeGet(ACCESS_TOKEN_KEY);
  },

  getRefreshToken: (): string | null => {
    return safeGet(REFRESH_TOKEN_KEY);
  },

  setTokens: (accessToken: string, refreshToken: string): void => {
    safeSet(ACCESS_TOKEN_KEY, accessToken);
    safeSet(REFRESH_TOKEN_KEY, refreshToken);
  },

  clearTokens: (): void => {
    safeRemove(ACCESS_TOKEN_KEY);
    safeRemove(REFRESH_TOKEN_KEY);
  },

  isAuthenticated: (): boolean => {
    return !!TokenService.getToken();
  },

  setNotificationPermission: (permission: string): void => {
    safeSet(NOTIFICATION_PERMISSION_KEY, permission);
  },

  getNotificationPermission: (): string | null => {
    return safeGet(NOTIFICATION_PERMISSION_KEY);
  },

  removeNotificationPermission: (): void => {
    safeRemove(NOTIFICATION_PERMISSION_KEY);
  },

  setFcmToken: (token: string): void => {
    safeSet(FCM_TOKEN_KEY, token);
  },

  getFcmToken: (): string | null => {
    return safeGet(FCM_TOKEN_KEY);
  },

  removeFcmToken: (): void => {
    safeRemove(FCM_TOKEN_KEY);
  },

  clearPushNotificationState: (): void => {
    safeRemove(FCM_TOKEN_KEY);
    safeRemove(NOTIFICATION_PERMISSION_KEY);
  },
};
