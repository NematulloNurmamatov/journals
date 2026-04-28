"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useFirebaseNotification } from "@/lib/api/hooks";

export function FirebaseNotificationRoot() {
  const { isAuthenticated } = useAuth();
  useFirebaseNotification(isAuthenticated);
  return null;
}
