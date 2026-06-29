import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Api {

  constructor(private http: HttpClient) {}

  getAllBooks() {
    return this.http.get(
      "https://openlibrary.org/search.json?q=harry+potter"
    );
  }

  
  getSingleBook(id:string) {
    return this.http.get(
      `https://openlibrary.org/works/${id}.json`
    );
  }
}