import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { AuthService } from '../services/auth';
import { Pizzaiolo } from '../pizzaiolo/pizzaiolo';

@Component({
  selector: 'app-ingredienti',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatCheckboxModule, Pizzaiolo],
  templateUrl: './ingredienti.html',
  styleUrl: './ingredienti.css',
})
export class Ingredienti {
  isLoggedIn = false;
  pizzaConsegnataAlPizzaiolo = false;

  constructor(private auth: AuthService) {
    this.isLoggedIn = this.auth.isAuthenticated();
  }

  isLoading = false;
  showSuccess = false;
  pizzaInForno = false;
  ingredientiFinali: string[] = [];
  progress = 0;
  ordineInviato = false;

  ingredienti = [
    { name: 'Mozzarella', img: '/ingredienti/mozzarella.webp', selected: false },
    { name: 'gorgonzola', img: '/ingredienti/gorgonzola.png', selected: false },
    { name: 'provola', img: '/ingredienti/provola.jpg', selected: false },
    { name: 'Bufala', img: '/ingredienti/bufala.jpg', selected: false },
    { name: 'stracchino', img: '/ingredienti/stracchino.jpg', selected: false },
    { name: 'Emmental', img: '/ingredienti/emmental-orig.avif', selected: false },
    { name: 'Pomodoro', img: '/ingredienti/pomodori-gocce.jpg', selected: false },
    { name: 'Ricotta', img: '/ingredienti/ricotta.jpg', selected: false },
    {
      name: 'funghi',
      img: '/ingredienti/funghi-porcini-cotti-nella-padella-sul-tavolo-in-legno-2gprfrm.jpg',
      selected: false,
    },
    { name: 'olive', img: '/ingredienti/pexels-polina-tankilevitch-4109910.jpg', selected: false },
    {
      name: 'prosciutto crudo',
      img: '/ingredienti/prosciutto-crudo-dolce-salato-gusto.jpg',
      selected: false,
    },
    { name: 'prosciutto cotto', img: '/ingredienti/Copy-of-Untitled-29.png', selected: false },
    { name: 'Speck', img: '/ingredienti/Speck-1208MJ-immagine-appendice-3.jpg', selected: false },
    { name: 'Pulled pork', img: '/ingredienti/SH_pulled_pork-1200x800.jpg', selected: false },
    { name: 'Kebab', img: '/ingredienti/Pizza-Kebab.webp', selected: false },

    { name: 'carciofini', img: '/ingredienti/carciofini-sottolio-finale.avif', selected: false },
    { name: 'würstel', img: '/ingredienti/wurst-683x1024.jpg', selected: false },
    { name: 'uovo', img: '/ingredienti/uovo-fritto.jpg', selected: false },
    {
      name: 'salsiccia',
      img: '/ingredienti/79e08f32fa8a036f84441baab7b7a7ff.jpg',
      selected: false,
    },
    { name: 'friarielli ', img: '/ingredienti/1508062667059.avif', selected: false },
    { name: 'cipolle ', img: '/ingredienti/cipolle-caramellate-0335a.jpg', selected: false },
    { name: 'salame  ', img: '/ingredienti/salame-milano-1.jpg', selected: false },
    { name: 'salame piccante ', img: '/ingredienti/salame-milano-1.jpg', selected: false },
    {
      name: 'verdure ',
      img: '/ingredienti/6A15D73E-79CF-4322-8329-CE4645C6BDA4.avif',
      selected: false,
    },
    { name: 'Rucola fresca ', img: '/ingredienti/rucola.jpg', selected: false },
    { name: 'Mortadella ', img: '/ingredienti/mortadella.jpg', selected: false },
    {
      name: 'pistacchio ',
      img: '/ingredienti/0f4921c8-fcab-4840-84a3-68c0684edcb8.webp',
      selected: false,
    },
    {
      name: ' capperi ',
      img: '/ingredienti/c2be3493ce42ee658842d93c6d54529d.jpg',
      selected: false,
    },
    { name: 'acciughe ', img: '/ingredienti/unnamed.jpg', selected: false },
    {
      name: 'bresaola ',
      img: '/ingredienti/bresaola-ingredienti-lavorazione-carni-spezie.jpg',
      selected: false,
    },
    { name: 'tonno ', img: '/ingredienti/Tonno al forno_orizz.webp', selected: false },
    { name: 'Ananas ', img: '/ingredienti/ananas.jpg', selected: false },
    { name: 'Mais ', img: '/ingredienti/Mais-2.png', selected: false },
    {
      name: 'Frutti di mare ',
      img: '/ingredienti/42BAA6E4-4B78-424C-B017-FB0767E11AF0.avif',
      selected: false,
    },
    { name: 'Polpo ', img: '/ingredienti/polpo_insalata.webp', selected: false },
    {
      name: 'Salmone affumicato ',
      img: '/ingredienti/AdobeStock_41555049-1200x900.jpg',
      selected: false,
    },
    { name: 'Crema di tartufo ', img: '/ingredienti/Crema-di-Tartufo.jpg', selected: false },
    {
      name: 'Noci o mandorle tostate ',
      img: '/ingredienti/nocciole-tostate-e-mandorle-nocciole-e-mandorle-rbkdy8.jpg',
      selected: false,
    },
    { name: 'Miele ', img: '/ingredienti/miele-integrale.webp', selected: false },
    { name: 'Crema di zucca ', img: '/ingredienti/images.jpeg', selected: false },
    { name: 'Pesto ', img: '/ingredienti/hd650x433_wm.webp', selected: false },
    { name: 'Stracciatella di burrata ', img: '/ingredienti/stracciatella.jpg', selected: false },
    {
      name: 'Nutella ',
      img: '/ingredienti/273445488_2324236351209270_4724203381860975038_n.jpg',
      selected: false,
    },
    {
      name: 'Crema pasticcera ',
      img: '/ingredienti/Crema-pasticcera_650x433_wm.avif',
      selected: false,
    },
    {
      name: 'Frutti di bosco ',
      img: '/ingredienti/Spaghetti-ai-frutti-di-bosco-952x667.jpg',
      selected: false,
    },
    { name: 'Banana ', img: '/ingredienti/bananas-1354785_1920.avif', selected: false },
    { name: 'Marshmallow ', img: '/ingredienti/marshmallow.jpg', selected: false },
    {
      name: 'Cocco grattugiato ',
      img: '/ingredienti/l_cocco--grattugiato-spezie.jpg',
      selected: false,
    },
    { name: 'crema di arachidi ', img: '/ingredienti/Burro-darachidi-1.jpg', selected: false },
    { name: 'm&m ', img: '/ingredienti/Plain-M&Ms-Pile.jpg', selected: false },
    {
      name: 'patate fritte/a forno ',
      img: '/ingredienti/patatine-al-forno-che-sembrano-fritte.jpg',
      selected: false,
    },
    {
      name: '🕵️‍♀️ ingrediente segreto',
      img: '/ingredienti/placeholder.png', // puoi usare un’immagine neutra o invisibile
      selected: false,
    },
  ];

  toggle(i: number, checked: boolean) {
    this.ingredienti[i].selected = checked;
  }

  creaPizza() {
    if (this.isLoading || this.ordineInviato) return;

    const selezionati = this.ingredienti.filter((i) => i.selected).map((i) => i.name);

    if (selezionati.length === 0) {
      alert('Seleziona almeno un ingrediente!');
      return;
    }

    this.isLoading = true;
    this.showSuccess = false;
    this.pizzaInForno = false;
    this.progress = 0;
    this.pizzaConsegnataAlPizzaiolo = false;

    this.auth.creaOrdine(selezionati).subscribe({
      next: () => {
        this.ingredientiFinali = selezionati;
        this.pizzaInForno = true;
        this.showSuccess = true;
        this.ordineInviato = true;

        setTimeout(() => {
          this.showSuccess = false;
        }, 3000);
      },
      error: () => alert('Errore nella creazione della pizza.'),
      complete: () => (this.isLoading = false),
    });
  }

  simulaConsegna() {
    this.progress = 0;
    const intervallo = setInterval(() => {
      this.progress += 10;
      if (this.progress >= 100) {
        clearInterval(intervallo);
        this.ordineInviato = false; // ✅ reset per permettere nuovo ordine
      }
    }, 500);
  }

  inviaAlPizzaiolo() {
    this.pizzaConsegnataAlPizzaiolo = true;
    this.simulaConsegna();
  }
}
