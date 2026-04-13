"use client";

import { useCallback, useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { onMessage } from "firebase/messaging";
import { notificationService } from "@/lib/api/services/notification.service";
import { TokenService } from "@/utils/storage";
import { notificationManager } from "@/utils/notificationManager";
import { getFirebaseVapidKey, getNotificationFcmSegment } from "@/lib/firebase/config";
import { useFirebaseMessaging, registerAndWaitForServiceWorker, requestFcmToken } from "./firebase";
import type { NotificationRegisterRequest } from "@/types/notification-type";
import type { NotificationListParams } from "@/types/notification-api";

const NOTIFICATION_UNREAD_QUERY_KEY = ["notificationUnreadCount"] as const;

// ─── React Query Hooks ───────────────────────────────────────────────────────

export function useNotificationRegisterMutation() {
  return useMutation({
    mutationFn: (body: NotificationRegisterRequest) => notificationService.registerToken(body),
  });
}

export function useNotificationUnreadCountQuery() {
  const token = TokenService.getToken();
  return useQuery({
    queryKey: NOTIFICATION_UNREAD_QUERY_KEY,
    queryFn: () => notificationService.getUnreadCount(),
    enabled: !!token,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
  });
}

export function useNotificationListQuery(params: NotificationListParams) {
  const token = TokenService.getToken();
  return useQuery({
    queryKey: ["notificationList", params] as const,
    queryFn: () => notificationService.getList(params),
    enabled: !!token,
    staleTime: 30 * 1000,
    placeholderData: (previousData) => previousData,
  });
}

export function useNotificationDetailQuery(notificationId: number | null) {
  const queryClient = useQueryClient();
  const token = TokenService.getToken();
  return useQuery({
    queryKey: ["notificationDetail", notificationId] as const,
    queryFn: async () => {
      const item = await notificationService.getDetail(notificationId!);
      await queryClient.invalidateQueries({ queryKey: ["notificationList"] });
      await queryClient.invalidateQueries({ queryKey: NOTIFICATION_UNREAD_QUERY_KEY });
      return item;
    },
    enabled: !!notificationId && notificationId > 0 && !!token,
    staleTime: 60 * 1000,
  });
}

// ─── Firebase Notification Hook ──────────────────────────────────────────────

interface NotificationState {
  isSupported: boolean;
  hasPermission: boolean;
  token: string | null;
  error: string | null;
}

const getBrowserPermission = (): NotificationPermission | null => {
  if (!notificationManager.isSupported()) return null;
  return Notification.permission;
};

export function useFirebaseNotification(isLoggedIn: boolean) {
  const queryClient = useQueryClient();
  const { mutate: notificationRegister } = useNotificationRegisterMutation();
  const { messaging, error: messagingError } = useFirebaseMessaging();

  const [notificationState, setNotificationState] = useState<NotificationState>(() => {
    const savedToken = TokenService.getFcmToken();
    const browserPermission = typeof window === "undefined" ? null : getBrowserPermission();
    const savedPermission = TokenService.getNotificationPermission();

    if (browserPermission === "granted" && savedPermission !== "granted") {
      TokenService.setNotificationPermission("granted");
    }

    return {
      isSupported: notificationManager.isSupported(),
      hasPermission: browserPermission === "granted",
      token: savedToken,
      error: null,
    };
  });

  // Messaging init xatosini qayd qilish
  useEffect(() => {
    if (messagingError) {
      setNotificationState((prev) => ({ ...prev, error: messagingError }));
    }
  }, [messagingError]);

  // ─── Bildirishnoma ko'rsatish ──────────────────────────────────────────────

  const showNotification = useCallback((title: string, body: string, data?: unknown) => {
    try {
      notificationManager.show({ title, message: body, type: "info" });
    } catch (err) {
      console.error("Error showing in-app notification:", err);
    }
    try {
      notificationManager.showBrowser(title, body, {
        data: data && typeof data === "object" ? (data as Record<string, unknown>) : undefined,
      });
    } catch (err) {
      console.error("Error showing browser notification:", err);
    }
  }, []);

  // ─── Background xabarlarni tinglash ────────────────────────────────────────

  const handleBackgroundMessage = useCallback(
    (event: MessageEvent) => {
      if (event.data?.type === "BACKGROUND_NOTIFICATION") {
        const { title, body, data } = event.data.payload as {
          title: string;
          body: string;
          data?: unknown;
        };
        showNotification(title, body, data);
        void queryClient.refetchQueries({ queryKey: NOTIFICATION_UNREAD_QUERY_KEY });
      }
    },
    [showNotification, queryClient],
  );

  useEffect(() => {
    navigator.serviceWorker?.addEventListener("message", handleBackgroundMessage);
    return () => {
      navigator.serviceWorker?.removeEventListener("message", handleBackgroundMessage);
    };
  }, [handleBackgroundMessage]);

  // ─── Ruxsat so'rash + FCM token olish ──────────────────────────────────────

  const requestNotificationPermission = useCallback(async () => {
    if (!messaging) return;

    try {
      setNotificationState((prev) => ({ ...prev, error: null }));

      if (!getFirebaseVapidKey()) {
        setNotificationState((prev) => ({ ...prev, error: "Firebase VAPID key not configured" }));
        return;
      }

      if (!("serviceWorker" in navigator)) {
        setNotificationState((prev) => ({
          ...prev,
          error: "Service Worker is not supported in this browser",
        }));
        return;
      }

      // Ruxsat so'rash
      let permission = getBrowserPermission() ?? "default";
      if (permission === "default") {
        permission = await notificationManager.requestPermission();
      }

      setNotificationState((prev) => ({ ...prev, hasPermission: permission === "granted" }));
      TokenService.setNotificationPermission(permission);

      if (permission !== "granted") {
        setNotificationState((prev) => ({
          ...prev,
          error: permission === "denied" ? "Notification permission denied" : null,
        }));
        return;
      }

      // Service worker ro'yxatdan o'tkazish
      const swRegistration = await registerAndWaitForServiceWorker();

      // FCM token olish
      const currentToken = await requestFcmToken(messaging, swRegistration);

      TokenService.setFcmToken(currentToken);
      TokenService.setNotificationPermission("granted");
      setNotificationState((prev) => ({ ...prev, token: currentToken }));

      notificationRegister({
        segment: getNotificationFcmSegment(),
        token: currentToken,
      });

      return currentToken;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to setup notifications";
      console.error("Notification setup error:", err);
      setNotificationState((prev) => ({ ...prev, error: errorMessage }));
    }
  }, [messaging, notificationRegister]);

  // ─── Login/logout ga reaktsiya ─────────────────────────────────────────────

  useEffect(() => {
    if (!isLoggedIn || !messaging) {
      TokenService.removeFcmToken();
      setNotificationState((prev) => ({ ...prev, token: null }));
      return;
    }

    if (!("serviceWorker" in navigator) || !getFirebaseVapidKey()) return;

    const savedToken = TokenService.getFcmToken();
    const currentPermission = getBrowserPermission();

    if (currentPermission === "granted") {
      TokenService.setNotificationPermission("granted");
    } else if (currentPermission === "denied") {
      TokenService.setNotificationPermission("denied");
    }

    if (savedToken && currentPermission === "granted") {
      setNotificationState((prev) => ({ ...prev, token: savedToken, hasPermission: true }));
    } else if (
      currentPermission === "default" ||
      (currentPermission === "granted" && !savedToken)
    ) {
      void requestNotificationPermission();
    } else if (currentPermission === "denied") {
      TokenService.removeFcmToken();
      TokenService.removeNotificationPermission();
      setNotificationState((prev) => ({ ...prev, token: null, hasPermission: false }));
    } else {
      setNotificationState((prev) => ({ ...prev, token: null, hasPermission: false }));
    }
  }, [isLoggedIn, messaging, requestNotificationPermission]);

  // ─── Foreground xabarlarni tinglash ────────────────────────────────────────

  useEffect(() => {
    if (!messaging || !isLoggedIn) return;

    let unsubscribe: (() => void) | undefined;
    try {
      unsubscribe = onMessage(messaging, (payload) => {
        const dataObj = payload.data && typeof payload.data === "object" ? payload.data : {};

        const title =
          payload.notification?.title ||
          (dataObj as Record<string, string>).title ||
          "New notification";

        const body =
          payload.notification?.body ||
          (dataObj as Record<string, string>).body ||
          (dataObj as Record<string, string>).message ||
          "You have a new message";

        notificationManager.show({ title, message: body, type: "info" });
        notificationManager.showBrowser(title, body, {
          data: dataObj as Record<string, unknown>,
        });
        void queryClient.refetchQueries({ queryKey: NOTIFICATION_UNREAD_QUERY_KEY });
      });
    } catch (err) {
      console.error("Error setting up FCM foreground listener:", err);
    }

    return () => {
      try {
        unsubscribe?.();
      } catch (e) {
        console.error("Error unsubscribing FCM listener:", e);
      }
    };
  }, [messaging, isLoggedIn, queryClient]);

  return { showNotification, requestNotificationPermission, notificationState };
}
