import type { FirebaseOptions } from "firebase/app";

function readEnv(key: string): string | undefined {
  const v = process.env[key];
  return v && v.length > 0 ? v : undefined;
}

export function getFirebaseWebConfig(): FirebaseOptions {
  return {
    apiKey: readEnv("NEXT_PUBLIC_FIREBASE_API_KEY"),
    authDomain: readEnv("NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN"),
    projectId: readEnv("NEXT_PUBLIC_FIREBASE_PROJECT_ID"),
    storageBucket: readEnv("NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET"),
    messagingSenderId: readEnv("NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID"),
    appId: readEnv("NEXT_PUBLIC_FIREBASE_APP_ID"),
    measurementId: readEnv("NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID"),
  };
}

export function getFirebaseVapidKey(): string | undefined {
  return readEnv("NEXT_PUBLIC_FIREBASE_VAPID_KEY");
}

export function getNotificationFcmSegment(): number {
  const raw = process.env.NEXT_PUBLIC_NOTIFICATION_FCM_SEGMENT;
  const n = raw ? Number.parseInt(raw, 10) : 1;
  return Number.isFinite(n) ? n : 1;
}

export function isFirebaseConfigured(): boolean {
  const c = getFirebaseWebConfig();
  return Boolean(
    c.apiKey &&
    c.authDomain &&
    c.projectId &&
    c.messagingSenderId &&
    c.appId &&
    getFirebaseVapidKey(),
  );
}
