import type { FirebaseOptions } from "firebase/app";

function normalize(v: string | undefined): string | undefined {
  return v && v.length > 0 ? v : undefined;
}

// Next.js only inlines static `process.env.LITERAL` member expressions at build time.
// A computed `process.env[key]` is never rewritten and resolves to `undefined` in the
// browser bundle, so every read below MUST be a literal `process.env.NEXT_PUBLIC_...`
// expression — do not refactor this back into a loop or a helper keyed by string.
const FIREBASE_ENV = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
  vapidKey: process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY,
};

export function getFirebaseWebConfig(): FirebaseOptions {
  return {
    apiKey: normalize(FIREBASE_ENV.apiKey),
    authDomain: normalize(FIREBASE_ENV.authDomain),
    projectId: normalize(FIREBASE_ENV.projectId),
    storageBucket: normalize(FIREBASE_ENV.storageBucket),
    messagingSenderId: normalize(FIREBASE_ENV.messagingSenderId),
    appId: normalize(FIREBASE_ENV.appId),
    measurementId: normalize(FIREBASE_ENV.measurementId),
  };
}

export function getFirebaseVapidKey(): string | undefined {
  return normalize(FIREBASE_ENV.vapidKey);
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
