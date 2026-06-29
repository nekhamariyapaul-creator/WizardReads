import { Routes } from '@angular/router';
import { Books } from './pages/books/books';
import { Singlepage } from './ui/singlepage/singlepage';
import { Contact } from './pages/contact/contact';
import { About } from './pages/about/about';
import { Home } from './pages/home/home';

export const routes: Routes = [
    {
        path:"",component:Home
    },
    {
        path:"about",component:About
    },
  
{
  path:"books",
  component:Books
},
{
  path:"single-page/:id",
  component:Singlepage
},
    {
        path:"contact",component:Contact
    }
];
