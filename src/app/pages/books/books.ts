import { ChangeDetectorRef, Component } from '@angular/core';
import { Api } from '../../api';
import { BookCard } from '../book-card/book-card';

@Component({
  selector: 'app-books',
  imports: [BookCard],
  templateUrl: './books.html',
  styleUrl: './books.css',
})

export class Books {

  books:any;

  constructor(
    private api:Api,
    private cdr:ChangeDetectorRef
  ){}

  ngOnInit(){

    this.api.getAllBooks().subscribe((res:any)=>{

      this.books = res.docs;

      this.cdr.detectChanges();

    })

  }
}