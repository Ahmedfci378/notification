import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';

export interface Book {
  _id: string;
  title: string;
  author: string;
  isLastBook?: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class BooksService {
  private apiUrl = 'http://localhost:3000/books';

  // signal لتخزين الكتب
  public books = signal<Book[]>([]);

  // signal لتخزين notification
  public notification = signal<string | null>(null);

  constructor(private http: HttpClient) {}

  getAllBooks(): void {
    this.http.get<{ status: number; message: string; data: Book[] }>(this.apiUrl)
      .pipe(
        tap(res => {
          const books = res.data; // صحح من res.books إلى res.data
          this.books.set(books);
  
          // Notification لو فيه كتاب واحد
          if (books.length === 1) {
            this.notification.set("warning..this the last book!");
          }
        })
      )
      .subscribe({
        error: err => console.error('HTTP Error:', err)
      });
  }
  
}
