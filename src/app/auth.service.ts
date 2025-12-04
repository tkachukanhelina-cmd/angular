import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly validUsername = 'angelina';
  private readonly validPassword = '123';

  login(username: string, password: string): boolean {
    const isValid =
      username === this.validUsername && password === this.validPassword;

    if (isValid) {
      localStorage.setItem('isLoggedIn', 'true');
    } else {
      localStorage.removeItem('isLoggedIn');
    }

    return isValid;
  }

  logout(): void {
    localStorage.removeItem('isLoggedIn');
  }

  /** Додаємо для сумісності зі старим кодом */
  isLoggedIn(): boolean {
    return localStorage.getItem('isLoggedIn') === 'true';
  }

  /** Це теж працює, але старий код викликає isLoggedIn() */
  isAuthenticated(): boolean {
    return this.isLoggedIn();
  }
}