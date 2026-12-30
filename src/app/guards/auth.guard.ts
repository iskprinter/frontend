import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthenticatorService } from 'src/app/services/authenticator/authenticator.service';

export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthenticatorService);
  const router = inject(Router);

  if (auth.isLoggedIn()) {
    return true;
  }

  return router.createUrlTree(
    ['/login'],
    {
      queryParams: {
        'return-url': state.url,
      },
    },
  );
};
