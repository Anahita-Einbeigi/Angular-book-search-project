import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class BooksService {
  private apiUrl = 'https://www.googleapis.com/books/v1/volumes?q=';

  constructor(private http: HttpClient) { }

  // Laddar böcker med ett standardvärde (t.ex. 'a')
  getDefaultBooks(): Observable<any> {
    return this.http.get<any>(this.apiUrl + 'a');
  }

  // Söker efter böcker baserat på en given sökfråga
  searchBooks(query: string): Observable<any> {
    return this.http.get<any>(this.apiUrl + query);
  }
}
