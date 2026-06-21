import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from './api.service';
import { StorageService } from './storage.service';
import { AuthResponse, User } from '../models/user.model';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  currentUser = signal<User | null>(null);

  constructor(
    private api: ApiService,
    private storage: StorageService,
    private router: Router
  ) {
    const savedUser = this.storage.getUser();
    if (savedUser) this.currentUser.set(savedUser);
  }

  register(data: { name: string; email: string; password: string; phone?: string }) {
    return this.api.post<{ success: boolean; data: AuthResponse }>('auth/register', data).pipe(
      tap((res) => this.handleAuthSuccess(res.data))
    );
  }

  login(data: { email: string; password: string }) {
    return this.api.post<{ success: boolean; data: AuthResponse }>('auth/login', data).pipe(
      tap((res) => this.handleAuthSuccess(res.data))
    );
  }

  private handleAuthSuccess(data: AuthResponse): void {
    this.storage.setToken(data.token);
    this.storage.setUser(data.user);
    this.currentUser.set(data.user);
  }

  logout(): void {
    this.storage.clear();
    this.currentUser.set(null);
    this.router.navigate(['/auth/login']);
  }

  isLoggedIn(): boolean {
    return !!this.storage.getToken();
  }

  getRole(): string | null {
    return this.currentUser()?.role || null;
  }
}