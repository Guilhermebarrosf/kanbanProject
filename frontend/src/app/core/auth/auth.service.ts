import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  isAuthenticated(): boolean {
    return true;
  }

  login(_: unknown) {
    return { subscribe: () => {} };
  }

  logout(): void {}
}
