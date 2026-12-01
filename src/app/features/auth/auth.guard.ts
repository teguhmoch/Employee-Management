import { inject } from '@angular/core';
import { CanActivateChildFn, CanActivateFn, Router } from '@angular/router';
import { AuthService } from './services/auth.service';

export const authRequired: CanActivateChildFn = () =>
  inject(AuthService).signedIn() || inject(Router).createUrlTree(['/login']);

export const guestsOnly: CanActivateFn = () =>
  !inject(AuthService).signedIn() || inject(Router).createUrlTree(['/employee']);
