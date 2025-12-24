import { Component, inject, effect } from '@angular/core';
import { Book, BooksService } from '../api/book-service';
import { PushNotificationService } from '../api/push-notification';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-books',
  templateUrl: './books.html',
  imports:[CommonModule],
  styleUrls: ['./books.css'],
})
export class Books{
  private booksService = inject(BooksService);
  private pushService = inject(PushNotificationService);
  private snackBar = inject(MatSnackBar);

  books = this.booksService.books;
  notification = this.booksService.notification;

  deviceToken: string | null = null;

  constructor() {
    this.booksService.getAllBooks();

    // طلب صلاحية الإشعارات وتخزين Device Token
    this.pushService.requestPermission().then(token => {
      this.deviceToken = token;
      const el = document.getElementById('tokenDisplay');
      if(el) el.innerText = token || 'No token yet';
    });

    // مراقبة Notification
    effect(() => {
      const notif = this.notification();
      if (notif) {
        this.snackBar.open(notif, 'إغلاق', { duration: 4000 });

        // إرسال رسالة للـ backend لإرسال Push Notification حقيقية
        if (this.deviceToken) {
          fetch('http://localhost:3000/send-notification', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: notif, token: this.deviceToken }),
          });
        }
      }
    });
  }
  trackById(index: number, book: Book) {
    return book._id;
  }
}
