import { Routes } from '@angular/router';
import { Punto4 } from './punto4/punto4';

export const routes: Routes = [
  { path: 'punto4', component: Punto4 },
  { path: '', redirectTo: '/punto4', pathMatch: 'full' }
];
