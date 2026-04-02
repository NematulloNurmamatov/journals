"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { TOKEN } from "@/constants";
import { TokenService } from "@/utils/storage";
import { useFirebaseNotification } from "@/lib/api/hooks";
export function FirebaseNotificationRoot() {
  const [isLoggedIn, setIsLoggedIn] = useState(() =>
    typeof window !== "undefined" ? !!TokenService.getToken() : false,
  );
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const syncFromStorage = useCallback(() => {
    setIsLoggedIn(!!TokenService.getToken());
  }, []);

  useEffect(() => {
    syncFromStorage();

    const onStorage = (e: StorageEvent) => {
      if (e.key === TOKEN || e.key === null) {
        syncFromStorage();
      }
    };

    window.addEventListener("storage", onStorage);
    intervalRef.current = setInterval(syncFromStorage, 2000);

    return () => {
      window.removeEventListener("storage", onStorage);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [syncFromStorage]);

  useFirebaseNotification(isLoggedIn);

  return null;
}
