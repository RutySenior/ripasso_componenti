import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Componente1 } from './componente1/componente1';
import { Esercizio1 } from './esercizio1/esercizio1';
import { Post } from './post/post';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Componente1, Esercizio1, Post, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ripasso_componenti');
  messaggio = 'Ciao dal componente padre!';
  //array di post va messo nell'app.ts
posts = [
{
titolo: 'titolo1',
testo: 'esempio di testo1'
},
{
titolo: 'titolo1',
testo: 'esempio di testo2'
},
{
titolo: 'titolo3',
testo: 'esempio di testo3'
}
];
}