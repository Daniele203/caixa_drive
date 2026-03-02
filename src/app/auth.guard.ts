import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const logado = localStorage.getItem('logado') === 'true';

  if (!logado) {
    return router.parseUrl('/login');
  }

  return true;
};
