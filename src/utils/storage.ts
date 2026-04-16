import { FCM_TOKEN } from "@/constants";

const FCM_TOKEN_KEY = FCM_TOKEN;
const NOTIFICATION_PERMISSION_KEY = "notification_permission";
const ANONYMOUS_TOKEN_KEY = "x_anonymous_token";

// Access token is stored in memory (not localStorage) for XSS protection
let memoryAccessToken: string | null = null;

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
    return memoryAccessToken;
  },

  setTokens: (accessToken: string, _refreshToken: string): void => {
    memoryAccessToken = accessToken;
    // Refresh token is managed via httpOnly cookies through /api/auth/* routes
  },

  setAccessToken: (accessToken: string): void => {
    memoryAccessToken = accessToken;
  },

  clearTokens: (): void => {
    memoryAccessToken = null;
    // Also clear the httpOnly cookie via API
    if (typeof window !== "undefined") {
      fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    }
  },

  isAuthenticated: (): boolean => {
    return !!memoryAccessToken;
  },

  /** Restore access token from httpOnly cookie via server */
  refreshFromCookie: async (): Promise<string | null> => {
    try {
      if (typeof window === "undefined") return null;
      const res = await fetch("/api/auth/refresh");
      if (!res.ok) {
        memoryAccessToken = null;
        return null;
      }
      const data = await res.json();
      if (data.access_token) {
        memoryAccessToken = data.access_token;
        return data.access_token;
      }
      return null;
    } catch {
      return null;
    }
  },

  /** Get session status from server cookie */
  getSession: async (): Promise<{ authenticated: boolean; access_token: string | null }> => {
    try {
      if (typeof window === "undefined") return { authenticated: false, access_token: null };
      const res = await fetch("/api/auth/session");
      if (!res.ok) return { authenticated: false, access_token: null };
      return await res.json();
    } catch {
      return { authenticated: false, access_token: null };
    }
  },

  // ─── Anonymous token (localStorage) ───────────────────────────────────────

  setAnonymousToken: (token: string): void => {
    safeSet(ANONYMOUS_TOKEN_KEY, token);
  },

  getAnonymousToken: (): string | null => {
    return safeGet(ANONYMOUS_TOKEN_KEY);
  },

  removeAnonymousToken: (): void => {
    safeRemove(ANONYMOUS_TOKEN_KEY);
  },

  // ─── FCM & Notification (localStorage da qoladi) ──────────────────────────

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
