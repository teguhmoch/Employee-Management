import { Injectable, signal } from "@angular/core";
import { MOCK_USER } from "./auth.mock-data";

const sessionKey = 'employee-management.mock-user';

@Injectable({providedIn: 'root'})

export class AuthService {
  private readonly authenticated = signal(sessionStorage.getItem(sessionKey) === MOCK_USER.username);
  readonly signedIn = this.authenticated.asReadonly();

  signIn(username: string, password: string): boolean {
    if (username.trim().toLowerCase() !== MOCK_USER.username ||password !== MOCK_USER.password) {
      return false;
    }

    sessionStorage.setItem(sessionKey, MOCK_USER.username);
    this.authenticated.set(true);
    return true;
  }

  signOut(): void {
    sessionStorage.removeItem(sessionKey);
    this.authenticated.set(false)
  }
}
