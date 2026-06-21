import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import {AuthService} from './auth';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const token = sessionStorage.getItem('token'); // Validamos el mismo token que usa el interceptor
  const authService = inject(AuthService);

  if (authService.isLoggedIn()) {
    return true; // Token válido, adelante
  }

  // Sin token, rebota al login
  router.navigate(['/login']);
  return false;
};
