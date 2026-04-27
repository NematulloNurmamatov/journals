import { FCM_TOKEN } from "@/constants";

const FCM_TOKEN_KEY = FCM_TOKEN;
const NOTIFICATION_PERMISSION_KEY = "notification_permission";
const ANONYMOUS_TOKEN_KEY = "x_anonymous_token";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api";

// Access token is stored in memory (not localStorage) for XSS protection
let memoryAccessToken: string | null = null;
/** Refresh token in memory when login response includes it (same pattern as cookie-based refresh). */
let memoryRefreshToken: string | null = null;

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

  setTokens: (accessToken: string, refreshToken: string): void => {
    memoryAccessToken = accessToken;
    memoryRefreshToken = refreshToken || null;
  },

  getRefreshToken: (): string | null => memoryRefreshToken,

  setAccessToken: (accessToken: string): void => {
    memoryAccessToken = accessToken;
  },

  clearTokens: (): void => {
    memoryAccessToken = null;
    memoryRefreshToken = null;
    // Also clear the httpOnly cookie via API
    if (typeof window !== "undefined") {
      fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    }
  },

  isAuthenticated: (): boolean => {
    return !!memoryAccessToken;
  },

  /**
   * Access tokenni yangilash: avvalo Next `/api/auth/refresh` (httpOnly cookie serverda).
   * Cookie bo‘lmasa yoki 401 bo‘lsa — xotiradagi refresh_token bilan to‘g‘ridan-to‘g‘ri API (POST, keyin 405 bo‘lsa GET).
   */
  refreshFromCookie: async (): Promise<string | null> => {
    try {
      if (typeof window === "undefined") return null;

      const applyRefreshPayload = (data: Record<string, unknown>): string | null => {
        const payload = (data?.data as Record<string, unknown> | undefined) ?? data;
        const access =
          (payload?.access as string | undefined) ?? (payload?.access_token as string | undefined);
        const refresh =
          (payload?.refresh as string | undefined) ??
          (payload?.refresh_token as string | undefined);
        if (access) {
          memoryAccessToken = access;
          if (refresh) memoryRefreshToken = refresh;
          return access;
        }
        return null;
      };

      const tryProxyRefresh = async (): Promise<string | null> => {
        const res = await fetch("/api/auth/refresh", {
          method: "GET",
          credentials: "include",
        });
        if (!res.ok) return null;
        const data = (await res.json()) as Record<string, unknown>;
        const fromPayload = applyRefreshPayload(data);
        if (fromPayload) return fromPayload;
        if (data.access_token && typeof data.access_token === "string") {
          memoryAccessToken = data.access_token;
          return data.access_token;
        }
        return null;
      };

      const tryDirectRefresh = async (refreshToken: string): Promise<string | null> => {
        const url = `${API_URL}/auth/refresh-token?refresh_token=${encodeURIComponent(refreshToken)}`;
        let res = await fetch(url, { method: "POST" });
        if (!res.ok && res.status === 405) {
          res = await fetch(url, { method: "GET" });
        }
        if (!res.ok) return null;
        const data = (await res.json()) as Record<string, unknown>;
        return applyRefreshPayload(data);
      };

      const fromCookie = await tryProxyRefresh();
      if (fromCookie) return fromCookie;

      const rt = memoryRefreshToken;
      if (rt) {
        try {
          const direct = await tryDirectRefresh(rt);
          if (direct) return direct;
        } catch {
          /* CORS yoki tarmoq */
        }
      }

      memoryAccessToken = null;
      return null;
    } catch {
      memoryAccessToken = null;
      return null;
    }
  },

  /** Get session status from server cookie */
  getSession: async (): Promise<{
    authenticated: boolean;
    access_token: string | null;
    refresh_token: string | null;
  }> => {
    try {
      if (typeof window === "undefined")
        return { authenticated: false, access_token: null, refresh_token: null };
      const res = await fetch("/api/auth/session");
      if (!res.ok) return { authenticated: false, access_token: null, refresh_token: null };
      return await res.json();
    } catch {
      return { authenticated: false, access_token: null, refresh_token: null };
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
