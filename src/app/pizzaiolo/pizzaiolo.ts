import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pizzaiolo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pizzaiolo.html',
  styleUrls: ['./pizzaiolo.css'],
})
export class Pizzaiolo implements OnChanges {
  @Input() ingredienti: string[] = [];

  stato = 'attesa';
  progressImpasto = 0;
  messaggio = '';

  ngOnChanges(changes: SimpleChanges) {
    if (changes['ingredienti'] && this.ingredienti.length > 0) {
      this.stato = 'impasto';
      this.progressImpasto = 0;
      this.messaggio = '';

      // Reazione all'ananas
      const contieneAnanas = this.ingredienti.some((i) => i.toLowerCase().includes('ananas'));
      if (contieneAnanas) {
        this.messaggio = '🍍 Ananas? Sei sicura Stella?';
      }

      // Simula impasto lento con barra
      const intervallo = setInterval(() => {
        this.progressImpasto += 2;
        if (this.progressImpasto >= 100) {
          clearInterval(intervallo);
          this.stato = 'pronta';
        }
      }, 1200); // 100% in 60 secondi
    }
  }
  attivaRenderingSegreto() {
    console.log('🍕 Bottone invisibile cliccato');
    // Puoi usarlo per triggerare qualcosa se vuoi
  }
}
