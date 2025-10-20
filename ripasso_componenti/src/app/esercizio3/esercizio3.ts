import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-esercizio3',
  imports: [CommonModule],
  templateUrl: './esercizio3.html',
  styleUrl: './esercizio3.css'
})
export class Esercizio3 {
  studenti: Studente[] = [
    { nome: 'Mario Rossi', voto: 28 },
    { nome: 'Luigi Bianchi', voto: 30 }
  ];

  nuovoNome: string = '';
  nuovoVoto: number | null = null;

  aggiungiStudente() {
    if (this.nuovoNome.trim() !== '' && this.nuovoVoto !== null) {
      this.studenti.push({ nome: this.nuovoNome, voto: this.nuovoVoto });
      this.nuovoNome = '';
      this.nuovoVoto = null;
    }
  }

  eliminaStudente(index: number) {
    this.studenti.splice(index, 1);
  }
}