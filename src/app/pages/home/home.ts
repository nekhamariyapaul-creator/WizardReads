import { Component } from '@angular/core';
import { Carousel } from "../../ui/carousel/carousel";
import { Footer } from '../../ui/footer/footer';
import { Cards } from "../../ui/cards/cards";

@Component({
  selector: 'app-home',
  imports: [Carousel, Footer, Cards],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
