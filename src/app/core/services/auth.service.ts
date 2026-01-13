// src/app/core/services/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { map, tap, catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

import { StorageService } from './storage.service';
import { LoginRequest, RegisterRequest, AuthResponse, DecodedToken } from '../models/auth.model';
import { ApiResponse } from '../models/api-response.model';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // private readonly API_URL = 'https://localhost:7271/api/Auth';
  private readonly API_URL = 'https://extracorporeal-untortiously-ellie.ngrok-free.dev/api/Auth';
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
  login(credentials: LoginRequest): Observable<ApiResponse<AuthResponse>> {
    return this.http.post<ApiResponse<AuthResponse>>(`${this.API_URL}/login`, credentials)
      .pipe(
        tap(response => {
          if (response.success && response.data) {
            this.storage.saveToken(response.data.token);

            const user: User = {
              id: 1, // API doesn't return ID, using 1 as default or could be extracted from token
              email: response.data.email,
              role: response.data.role.toLowerCase() as 'admin' | 'user'
            };

            this.storage.saveUser(user);
            this.currentUserSubject.next(user);
          }
        })
      );
  }

  // Register
  register(credentials: RegisterRequest): Observable<ApiResponse<AuthResponse>> {
    return this.http.post<ApiResponse<AuthResponse>>(`${this.API_URL}/register`, credentials)
      .pipe(
        tap(response => {
          if (response.success && response.data) {
            this.storage.saveToken(response.data.token);

            const user: User = {
              id: 1,
              email: response.data.email,
              role: response.data.role.toLowerCase() as 'admin' | 'user'
            };

            this.storage.saveUser(user);
            this.currentUserSubject.next(user);
          }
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
