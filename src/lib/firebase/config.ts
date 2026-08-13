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

// A VAPID public key is an uncompressed P-256 point: 65 bytes, which is 87 base64url
// characters unpadded (88 with the single `=`). Firebase feeds this straight to `atob()`
// after swapping only `-`/`_`, so any stray character — an unbalanced quote left behind by
// dotenv, a trailing shell redirect, a smart quote — surfaces as an opaque
// "Failed to execute 'atob'" InvalidCharacterError from inside the SDK. Reject it here
// instead, where we can say what is actually wrong.
const VAPID_KEY_PATTERN = /^[A-Za-z0-9_-]{86,88}={0,2}$/;

export function getFirebaseVapidKey(): string | undefined {
  const raw = normalize(FIREBASE_ENV.vapidKey);
  if (!raw) return undefined;

  // Tolerate the common .env slips: surrounding whitespace, and quotes that dotenv only
  // strips when they are balanced.
  const key = raw.trim().replace(/^(["'])(.*)\1$/, "$2");

  if (!VAPID_KEY_PATTERN.test(key)) {
    const badChars = Array.from(new Set(key.replace(/[A-Za-z0-9_\-=]/g, ""))).join("");
    console.warn(
      "[firebase] NEXT_PUBLIC_FIREBASE_VAPID_KEY is malformed; push notifications are disabled. " +
        `Expected 87 base64url characters, got ${key.length}` +
        (badChars ? `, including invalid character(s): ${JSON.stringify(badChars)}` : "") +
        ". Re-copy it unquoted from Firebase Console > Project Settings > Cloud Messaging > Web Push certificates.",
    );
    return undefined;
  }

  return key;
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
