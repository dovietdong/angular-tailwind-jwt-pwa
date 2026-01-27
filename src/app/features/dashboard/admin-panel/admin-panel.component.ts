// src/app/features/dashboard/admin-panel/admin-panel.component.ts
import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '@app/core/services/auth.service';
import {environment} from "../../../../environments/environment";

interface ReqResUser {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
}

@Component({
  selector: 'app-admin-panel',
  templateUrl: './admin-panel.component.html',
  styleUrls: ['./admin-panel.component.css']
})
export class AdminPanelComponent implements OnInit {
  private readonly API_URL = environment.apiUrl;
  users: ReqResUser[] = [];
  loading = false;
  currentPage = 1;
  totalPages = 1;

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.loadUsers(this.currentPage);
  }

  loadUsers(page: number): void {
    this.loading = true;

    this.http.get<any>(this.API_URL + `/api/Users?page=${page}`)
      .subscribe({
        next: (response) => {
          this.users = response.data;
          this.currentPage = response.page;
          this.totalPages = response.total_pages;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
        }
      });
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.loadUsers(this.currentPage + 1);
    }
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.loadUsers(this.currentPage - 1);
    }
  }

  deleteUser(id: number): void {
    if (confirm('Are you sure you want to delete this user?')) {
      this.http.delete(`https://reqres.in/api/users/${id}`)
        .subscribe({
          next: () => {
            this.users = this.users.filter(u => u.id !== id);
          }
        });
    }
  }
}
