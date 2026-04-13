"use client";

import { useEffect, useState } from "react";
import { getMessaging, type Messaging } from "firebase/messaging";
import { getApp, getApps, initializeApp } from "firebase/app";
import {
  getFirebaseVapidKey,
  getFirebaseWebConfig,
  isFirebaseConfigured,
} from "@/lib/firebase/config";

/**
 * Firebase app va Messaging instance ni ishga tushiradi.
 * Agar config to'liq bo'lmasa yoki brauzer qo'llab-quvvatlamasa — null qaytaradi.
 */
export function useFirebaseMessaging() {
  const [messaging, setMessaging] = useState<Messaging | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;
    if (!isFirebaseConfigured()) return;

    const vapidKey = getFirebaseVapidKey();
    if (!vapidKey) return;

    const cfg = getFirebaseWebConfig();
    if (!cfg.apiKey || !cfg.authDomain || !cfg.projectId || !cfg.messagingSenderId || !cfg.appId) {
      return;
    }

    try {
      const app = getApps().length > 0 ? getApp() : initializeApp(cfg);
      setMessaging(getMessaging(app));
    } catch (err) {
      console.error("Failed to initialize Firebase:", err);
      setError("Failed to initialize Firebase");
    }
  }, []);

  return { messaging, error };
}
