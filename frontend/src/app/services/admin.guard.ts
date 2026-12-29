import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth';

// Un "guard" decide si se puede entrar a una ruta.
// Esto solo mejora la experiencia: la seguridad real la pone Laravel
// (el middleware "admin" rechaza con 403 a quien no sea administrador).
export const adminGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  return auth.esAdmin() ? true : router.createUrlTree(['/']);
};
