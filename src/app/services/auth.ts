import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private users: any[] = [];
  private isLoggedIn = false;

  constructor(private router: Router) {}

  register(user: any) {
    const exists = this.users.find(u => u.email === user.email);
    if (exists) return false;
    this.users.push(user);
    return true;
  }

  login(email: string, password: string) {
    const user = this.users.find(u => u.email === email && u.password === password);
    if (user) {
      this.isLoggedIn = true;
      this.router.navigate(['/home']);
      return true;
    }
    return false;
  }

  logout() {
    this.isLoggedIn = false;
    this.router.navigate(['/login']);
  }

  get isAuthenticated() {
    return this.isLoggedIn;
  }
}
