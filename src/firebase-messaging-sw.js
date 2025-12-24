// firebase-messaging-sw.js
importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyA0OR4kRKXvi-uQSdqLUXHzGf_O08VRlks",
  authDomain: "books-notification-a422d.firebaseapp.com",
  projectId: "books-notification-a422d",
  storageBucket: "books-notification-a422d.firebasestorage.app",
  messagingSenderId: "182041650386",
  appId: "1:182041650386:web:0ad38df78cb02276e1390b",
  measurementId: "G-E5BVZDHB84"
});

const messaging = firebase.messaging();
