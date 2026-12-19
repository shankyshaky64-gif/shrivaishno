importScripts("https://www.gstatic.com/firebasejs/11.6.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/11.6.1/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyCeVxGr5pIeEqUKAl9mF6g-nZ2Vsc_bXIQ",
  authDomain: "shri-vaishno-sudh-soya-chaap.firebaseapp.com",
  projectId: "shri-vaishno-sudh-soya-chaap",
  storageBucket: "shri-vaishno-sudh-soya-chaap.firebasestorage.app",
  messagingSenderId: "562440040885",
  appId: "1:562440040885:web:0c43d41ac598e7ea68e9fc"
});

const messaging = firebase.messaging();

// Jab phone lock ho ya app background mein ho, tab yeh notification dikhayega
messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "🛵 Naya Order Aaya Hai!";
  const options = {
    body: payload.notification?.body || "Order check aur accept karne ke liye tap karein.",
    vibrate: [200, 100, 200, 100, 200],
    requireInteraction: true
  };

  self.registration.showNotification(title, options);
});