import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Api {

  constructor(private http: HttpClient) {}

  // for books page
  getAllBooks() {
    return this.http.get(
      "https://openlibrary.org/search.json?q=harry+potter"
    );
  }

  // for single page
  getSingleBook(id:string) {
    return this.http.get(
      `https://openlibrary.org/works/${id}.json`
    );
  }
}