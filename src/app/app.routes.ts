import { Routes } from '@angular/router';
import { CitasComponent } from './componentes/citas-component/citas-component';
import { authGuard } from './services/auth.guard';
import { Login } from './componentes/login/login';
import { RegistroComponent } from './componentes/registro-component/registro-component';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'registro', component: RegistroComponent },
  { path: 'citas', component: CitasComponent, canActivate: [authGuard] },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' }
];
