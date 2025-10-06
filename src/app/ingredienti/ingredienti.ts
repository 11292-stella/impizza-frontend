import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-ingredienti',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  templateUrl: './ingredienti.html',
  styleUrl: './ingredienti.css',
})
export class Ingredienti {}
