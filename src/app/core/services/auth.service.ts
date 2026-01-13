// src/app/core/services/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { map, tap, catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

import { StorageService } from './storage.service';
import { LoginRequest, RegisterRequest, AuthResponse, DecodedToken } from '../models/auth.model';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly API_URL = 'https://reqres.in/api';
  private currentUserSubject: BehaviorSubject<User | null>;
  public currentUser$: Observable<User | null>;

  constructor(
    private http: HttpClient,
    private storage: StorageService,
    private router: Router
  ) {
    this.currentUserSubject = new BehaviorSubject<User | null>(this.storage.getUser());
    this.currentUser$ = this.currentUserSubject.asObservable();
  }

  get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  // Login
  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API_URL}/login`, credentials)
      .pipe(
        tap(response => {
          this.storage.saveToken(response.token);

          // Determine role based on email (simulate role-based)
          const role = credentials.email.includes('@admin.com') ? 'admin' : 'user';

          const user: User = {
            id: response.id || 1,
            email: credentials.email,
            role: role
          };

          this.storage.saveUser(user);
          this.currentUserSubject.next(user);
        })
      );
  }

  // Register
  register(credentials: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API_URL}/register`, credentials)
      .pipe(
        tap(response => {
          this.storage.saveToken(response.token);

          const role = credentials.email.includes('@admin.com') ? 'admin' : 'user';

          const user: User = {
            id: response.id || 1,
            email: credentials.email,
            role: role
          };

          this.storage.saveUser(user);
          this.currentUserSubject.next(user);
        })
      );
  }

  // Logout
  logout(): void {
    this.storage.clearAll();
    this.currentUserSubject.next(null);
    this.router.navigate(['/auth/login']);
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    const token = this.storage.getToken();
    if (!token) return false;

    return !this.isTokenExpired(token);
  }

  // Check if token is expired
  isTokenExpired(token?: string): boolean {
    const tokenToCheck = token || this.storage.getToken();
    if (!tokenToCheck) return true;

    try {
      const decoded: DecodedToken = jwtDecode(tokenToCheck);
      const currentTime = Date.now() / 1000;
      return decoded.exp < currentTime;
    } catch (error) {
      return true;
    }
  }

  // Check if user has role
  hasRole(role: string): boolean {
    const user = this.currentUserValue;
    return user?.role === role;
  }

  // Get user role
  getUserRole(): string | undefined {
    return this.currentUserValue?.role;
  }
}
