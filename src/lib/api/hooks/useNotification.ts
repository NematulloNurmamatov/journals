"use client";

import { useCallback, useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getMessaging, getToken, onMessage, type Messaging } from "firebase/messaging";
import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { notificationService } from "@/lib/api/services/notification.service";
import { TokenService } from "@/utils/storage";
import { notificationManager } from "@/utils/notificationManager";
import {
  getFirebaseVapidKey,
  getFirebaseWebConfig,
  getNotificationFcmSegment,
  isFirebaseConfigured,
} from "@/lib/firebase/config";
import type { NotificationRegisterRequest } from "@/types/notification-type";
import type { NotificationListParams } from "@/types/notification-api";

const NOTIFICATION_UNREAD_QUERY_KEY = ["notificationUnreadCount"] as const;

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

/**
 * Batafsil ochilganda backend odatda o‘qilgan deb belgilaydi — shuning uchun muvaffaqiyatdan keyin
 * ro‘yxat va unread soni yangilanadi (e-slib NotificationDrawer `refetch` + `reFetchCount` bilan bir xil).
 */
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
  const [messaging, setMessaging] = useState<Messaging | null>(null);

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

  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;
    if (!isFirebaseConfigured()) return;

    const vapidKey = getFirebaseVapidKey();
    if (!vapidKey) return;

    const cfg = getFirebaseWebConfig();
    if (!cfg.apiKey || !cfg.authDomain || !cfg.projectId || !cfg.messagingSenderId || !cfg.appId) {
      return;
    }

    let app: FirebaseApp;
    try {
      app = getApps().length > 0 ? getApp() : initializeApp(cfg);
    } catch (error) {
      console.error("Failed to initialize Firebase:", error);
      setNotificationState((prev) => ({ ...prev, error: "Failed to initialize Firebase" }));
      return;
    }

    try {
      setMessaging(getMessaging(app));
    } catch (error) {
      console.error("Failed to get Firebase Messaging:", error);
      setNotificationState((prev) => ({
        ...prev,
        error: "Failed to initialize Firebase Messaging",
      }));
    }
  }, []);

  const showNotification = useCallback((title: string, body: string, data?: unknown) => {
    try {
      notificationManager.show({ title, message: body, type: "info" });
    } catch (error) {
      console.error("Error showing in-app notification:", error);
    }
    try {
      notificationManager.showBrowser(title, body, {
        data: data && typeof data === "object" ? (data as Record<string, unknown>) : undefined,
      });
    } catch (error) {
      console.error("Error showing browser notification:", error);
    }
  }, []);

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

  const requestNotificationPermission = useCallback(async () => {
    if (!messaging) return;

    const VAPID_KEY = getFirebaseVapidKey();
    try {
      setNotificationState((prev) => ({ ...prev, error: null }));

      if (!VAPID_KEY) {
        const errorMsg =
          "Firebase VAPID key is not configured. Add NEXT_PUBLIC_FIREBASE_VAPID_KEY to your environment.";
        console.error(errorMsg);
        setNotificationState((prev) => ({ ...prev, error: errorMsg }));
        return;
      }

      if (!("serviceWorker" in navigator)) {
        const errorMsg = "Service Worker is not supported in this browser";
        console.error(errorMsg);
        setNotificationState((prev) => ({ ...prev, error: errorMsg }));
        return;
      }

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

      let swRegistration: ServiceWorkerRegistration | null = null;

      try {
        let registration = await navigator.serviceWorker.getRegistration();

        if (!registration) {
          registration = await navigator.serviceWorker.register("/firebase-messaging-sw.js", {
            scope: "/",
          });
          if (!registration) {
            throw new Error("Failed to register service worker");
          }

          await new Promise<void>((resolve) => {
            if (registration!.installing) {
              registration!.installing.addEventListener("statechange", function () {
                if (this.state === "installed" || this.state === "activated") resolve();
              });
            } else if (registration!.waiting || registration!.active) {
              resolve();
            } else {
              resolve();
            }
          });
        }

        const readyRegistration = await navigator.serviceWorker.ready;

        if (readyRegistration.active?.state !== "activated") {
          await new Promise<void>((resolve) => {
            if (readyRegistration.installing) {
              readyRegistration.installing.addEventListener("statechange", function () {
                if (this.state === "activated") resolve();
              });
            } else if (readyRegistration.waiting) {
              readyRegistration.update();
              readyRegistration.waiting.addEventListener("statechange", function () {
                if (this.state === "activated") resolve();
              });
            } else {
              resolve();
            }
          });
        }

        const activeRegistration = await navigator.serviceWorker.getRegistration("/");
        swRegistration = activeRegistration || readyRegistration || registration || null;

        if (!swRegistration) {
          throw new Error("Service Worker registration is not available");
        }

        if (swRegistration.active?.state !== "activated" && swRegistration.waiting) {
          swRegistration.waiting.postMessage({ type: "SKIP_WAITING" });
          await new Promise((r) => setTimeout(r, 1000));
          swRegistration = (await navigator.serviceWorker.getRegistration("/")) || swRegistration;
        }

        let pushManagerReady = false;
        let attempts = 0;
        const maxAttempts = 20;

        while (!pushManagerReady && attempts < maxAttempts) {
          const currentRegistration = await navigator.serviceWorker.getRegistration("/");
          if (currentRegistration?.active?.state === "activated") {
            if (currentRegistration.pushManager && "subscribe" in currentRegistration.pushManager) {
              pushManagerReady = true;
              swRegistration = currentRegistration;
              break;
            }
          }
          attempts++;
          await new Promise((r) => setTimeout(r, 500));
        }

        if (!pushManagerReady || !swRegistration?.pushManager) {
          throw new Error(
            "PushManager is not available after waiting. The service worker may not support push.",
          );
        }
      } catch (swError) {
        console.error("Service Worker registration failed:", swError);
        setNotificationState((prev) => ({
          ...prev,
          error: `Service Worker registration failed: ${(swError as Error).message}`,
        }));
        return;
      }

      try {
        if (!swRegistration?.pushManager) {
          throw new Error("Service Worker registration or PushManager is not available");
        }

        await new Promise((r) => setTimeout(r, 500));

        let currentToken: string | null = null;
        let retryCount = 0;
        const maxRetries = 5;

        while (retryCount < maxRetries && !currentToken) {
          try {
            if (!swRegistration?.pushManager) {
              const fresh = await navigator.serviceWorker.getRegistration("/");
              if (!fresh?.pushManager) throw new Error("PushManager not available");
              swRegistration = fresh;
            }

            currentToken = await getToken(messaging, {
              vapidKey: VAPID_KEY,
              serviceWorkerRegistration: swRegistration!,
            }).catch((firebaseError: unknown) => {
              const errorMessage =
                firebaseError instanceof Error ? firebaseError.message : String(firebaseError);
              if (
                (errorMessage.includes("pushManager") ||
                  errorMessage.includes("Cannot read properties")) &&
                swRegistration?.pushManager
              ) {
                console.warn(
                  "Firebase pushManager warning (retrying without explicit SW):",
                  errorMessage,
                );
                return getToken(messaging, { vapidKey: VAPID_KEY });
              }
              throw firebaseError;
            });

            if (currentToken) break;
          } catch (tokenError: unknown) {
            const errorMessage =
              tokenError instanceof Error ? tokenError.message : String(tokenError);
            console.error(`FCM token error (attempt ${retryCount + 1}):`, errorMessage);

            if (
              errorMessage.includes("pushManager") ||
              errorMessage.includes("Cannot read properties") ||
              errorMessage.includes("undefined") ||
              errorMessage.includes("reading")
            ) {
              retryCount++;
              if (retryCount < maxRetries) {
                const waitTime = 1000 * retryCount;
                await new Promise((r) => setTimeout(r, waitTime));
                await navigator.serviceWorker.ready;
                const retryRegistration = await navigator.serviceWorker.getRegistration("/");
                if (!retryRegistration?.pushManager) {
                  throw new Error("PushManager not available after retry");
                }
                swRegistration = retryRegistration;
                continue;
              }
            }
            throw tokenError;
          }
        }

        if (currentToken) {
          TokenService.setFcmToken(currentToken);
          TokenService.setNotificationPermission("granted");
          setNotificationState((prev) => ({ ...prev, token: currentToken }));
          notificationRegister({
            segment: getNotificationFcmSegment(),
            token: currentToken,
          });
          return currentToken;
        }

        setNotificationState((prev) => ({
          ...prev,
          error: "No registration token available after retries",
        }));
      } catch (tokenError: unknown) {
        const errorMessage = tokenError instanceof Error ? tokenError.message : String(tokenError);
        console.error("Failed to retrieve FCM token:", tokenError);
        setNotificationState((prev) => ({
          ...prev,
          error: `Failed to retrieve FCM token: ${errorMessage}`,
        }));
      }
    } catch (error) {
      console.error("Error requesting notification permission:", error);
      setNotificationState((prev) => ({
        ...prev,
        error: "Failed to request notification permission",
      }));
    }
  }, [messaging, notificationRegister]);

  useEffect(() => {
    if (!isLoggedIn || !messaging) {
      TokenService.removeFcmToken();
      setNotificationState((prev) => ({ ...prev, token: null }));
      return;
    }

    if (!("serviceWorker" in navigator)) {
      console.warn("Service Worker not supported");
      return;
    }

    if (!getFirebaseVapidKey()) {
      console.warn("Firebase VAPID key not configured");
      return;
    }

    const savedToken = TokenService.getFcmToken();
    const currentPermission = getBrowserPermission();

    if (currentPermission === "granted") {
      TokenService.setNotificationPermission("granted");
    } else if (currentPermission === "denied") {
      TokenService.setNotificationPermission("denied");
    }

    if (savedToken && currentPermission === "granted") {
      setNotificationState((prev) => ({
        ...prev,
        token: savedToken,
        hasPermission: true,
      }));
    } else if (currentPermission === "default") {
      void requestNotificationPermission();
    } else if (currentPermission === "granted" && !savedToken) {
      void requestNotificationPermission();
    } else if (currentPermission === "denied") {
      TokenService.removeFcmToken();
      TokenService.removeNotificationPermission();
      setNotificationState((prev) => ({ ...prev, token: null, hasPermission: false }));
    } else {
      setNotificationState((prev) => ({ ...prev, token: null, hasPermission: false }));
    }
  }, [isLoggedIn, messaging, requestNotificationPermission]);

  useEffect(() => {
    if (!messaging || !isLoggedIn) return;

    let unsubscribe: (() => void) | undefined;
    try {
      unsubscribe = onMessage(messaging, (payload) => {
        const dataObj = payload.data && typeof payload.data === "object" ? payload.data : {};

        const title =
          payload.notification?.title ||
          (dataObj as Record<string, string>).title ||
          (dataObj as { notification?: { title?: string } }).notification?.title ||
          "New notification";

        const body =
          payload.notification?.body ||
          (dataObj as Record<string, string>).body ||
          (dataObj as Record<string, string>).message ||
          (dataObj as { notification?: { body?: string } }).notification?.body ||
          "You have a new message";

        try {
          notificationManager.show({ title, message: body, type: "info" });
        } catch (notifError) {
          console.error("Error showing foreground notification:", notifError);
        }

        notificationManager.showBrowser(title, body, { data: dataObj as Record<string, unknown> });
        void queryClient.refetchQueries({ queryKey: NOTIFICATION_UNREAD_QUERY_KEY });
      });
    } catch (messagingError) {
      console.error("Error setting up FCM foreground listener:", messagingError);
    }

    return () => {
      if (unsubscribe) {
        try {
          unsubscribe();
        } catch (e) {
          console.error("Error unsubscribing FCM listener:", e);
        }
      }
    };
  }, [messaging, isLoggedIn, queryClient]);

  return {
    showNotification,
    requestNotificationPermission,
    notificationState,
  };
}
