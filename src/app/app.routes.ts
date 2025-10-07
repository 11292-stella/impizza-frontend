import { Routes } from '@angular/router';

import { Login } from './login/login';

import { Home } from './home/home';
import { Ingredienti } from './ingredienti/ingredienti';
import { authGuard } from './services/auth.guard';
export const routes: Routes = [
  {
    path: 'ordini',
    component: Ingredienti,
    canActivate: [authGuard],
  },
  { path: '', component: Home }, // pagina iniziale
  { path: 'login', component: Login }, //form login
  { path: 'ingredienti', component: Ingredienti }, // pagina ingredienti
];
