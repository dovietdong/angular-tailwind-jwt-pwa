// src/app/features/dashboard/dashboard/dashboard.component.ts
import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from 'src/app/core/services/auth.service';
import { User } from 'src/app/core/models/user.model';
import { ApiResponse } from 'src/app/core/models/api-response.model';
import {environment} from "../../../../environments/environment";

interface ReqResUser {
  id: number;
  email: string;
  username: string;
  role: string;
  avatar: string;
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  private readonly API_URL = environment.apiUrl;

  currentUser: User | null = null;
  users: ReqResUser[] = [];
  loading = false;
  error = '';

  constructor(
    private authService: AuthService,
    private http: HttpClient
  ) { }

  ngOnInit(): void {
    this.currentUser = this.authService.currentUserValue;
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.error = '';

    this.http.get<ApiResponse<ReqResUser[]>>(this.API_URL + '/api/Users')
      .subscribe({
        next: (response) => {
          if (response.success) {
            this.users = response.data;
          }
          this.loading = false;
        },
        error: (error) => {
          this.error = 'Failed to load users';
          this.loading = false;
        }
      });
  }
}
