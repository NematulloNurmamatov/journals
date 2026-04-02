// Firebase messaging service worker — config must match NEXT_PUBLIC_FIREBASE_* in the app (e-slib.uz parity).
importScripts("https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js");

const firebaseConfig = {
  apiKey: "AIzaSyB4zLd8fNyH9VnIt6eXvegOUza5BYKLzPY",
  authDomain: "slibuz-642ae.firebaseapp.com",
  projectId: "slibuz-642ae",
  storageBucket: "slibuz-642ae.firebasestorage.app",
  messagingSenderId: "862501005513",
  appId: "1:862501005513:web:abf50286f8f38c01830518",
  measurementId: "G-H58BKXLT7S",
};

firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title =
    payload.notification?.title || payload.data?.title || "New notification";
  const body =
    payload.notification?.body ||
    payload.data?.body ||
    payload.data?.message ||
    "You have a new message";

  self.clients.matchAll().then((clients) => {
    clients.forEach((client) => {
      client.postMessage({
        type: "BACKGROUND_NOTIFICATION",
        payload: {
          title,
          body,
          data: payload.data,
          fullPayload: payload,
          timestamp: new Date().toISOString(),
        },
      });
    });
  });

  return self.registration.showNotification(title, {
    body,
    data: payload.data,
  });
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  if (event.action === "open" || !event.action) {
    event.waitUntil(
      self.clients.matchAll({ type: "window" }).then((clientList) => {
        for (const client of clientList) {
          if ("focus" in client) {
            return client.focus();
          }
        }
        if (self.clients.openWindow) {
          return self.clients.openWindow("/");
        }
      }),
    );
  }
});
