import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { Login } from '../login/login';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MatCardModule, CommonModule, Login],

  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
