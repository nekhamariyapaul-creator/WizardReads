import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Api } from '../../api';

@Component({
  selector: 'app-singlepage',
  imports: [],
  templateUrl: './singlepage.html',
  styleUrl: './singlepage.css'
})

export class Singlepage {

  singleData:any;
  bookId:any;

  constructor(
    private ar:ActivatedRoute,
    private api:Api,
    private cdr:ChangeDetectorRef
  ){}

  ngOnInit(){

    this.bookId = this.ar.snapshot.params['id'];

    this.api.getSingleBook(this.bookId).subscribe((res:any)=>{

      console.log(res);

      this.singleData = res;

      this.cdr.detectChanges();

    })

  }

}