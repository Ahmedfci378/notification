import { Injectable } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';

const firebaseConfig = {
  apiKey: "AIzaSyA0OR4kRKXvi-uQSdqLUXHzGf_O08VRlks",
  authDomain: "books-notification-a422d.firebaseapp.com",
  projectId: "books-notification-a422d",
  storageBucket: "books-notification-a422d.firebasestorage.app",
  messagingSenderId: "182041650386",
  appId: "1:182041650386:web:0ad38df78cb02276e1390b",
  measurementId: "G-E5BVZDHB84"
};

@Injectable({
  providedIn: 'root',
})
export class PushNotificationService {
  private app = initializeApp(firebaseConfig);
  private messaging = getMessaging(this.app);

  // نسجل Device Token
  async requestPermission(): Promise<string | null> {
    try {
      const token = await getToken(this.messaging, {
        vapidKey: 'BH7xfgxrZtghhOBHSwVB4yd9fNWJbisDKrCUNNfz9mob3LYJ1ylifr8pe6JdTz85_kOB3XCWDebSj8MJCC1Io8k'
      });
      console.log('Device Token:', token);
      return token; // ابعته للـ backend لتسجيله
    } catch (err) {
      console.error('Permission denied', err);
      return null;
    }
  }

  // الاستماع للرسائل أثناء تشغيل التطبيق
  listenMessages(callback: (payload: any) => void) {
    onMessage(this.messaging, payload => callback(payload));
  }
}
