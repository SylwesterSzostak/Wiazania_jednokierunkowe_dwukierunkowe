import { Component } from '@angular/core';

// importujemy moduł obsługujący formularze i dyrektywę ngModel
import { FormsModule } from '@angular/forms';

// importujemy interfejs Osoba z osobnego pliku
import { Osoba } from './interfejs';

@Component({
  selector: 'app-root',
  standalone: true,

  // udostępniamy FormsModule w tym komponencie
  imports: [FormsModule],

  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // dane wykorzystywane w poprzednim ćwiczeniu
  tytul = 'Moja pierwsza aplikacja';
  powitanie = 'Witaj';

  // trzy osobne właściwości zastąpiono obiektem osoba
  osoba: Osoba = {
    imie: 'Tadeusz',
    nazwisko: 'Nowak',
    zdjecie: '/images/obraz_1.jpg'
  };

  //właściwości używane do wiązania stylów i klas
  kolor = 'yellow';
  wyrownanie = 'center';
  aktywna = true;

  // metoda obsługująca kliknięcie przycisku
  zmienKolor() {
    if (this.kolor === 'yellow') {
      this.kolor = 'lightgreen';
    } else {
      this.kolor = 'yellow';
    }
  }
}
