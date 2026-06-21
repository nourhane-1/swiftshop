import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../core/services/api.service';
import { User } from '../../../core/models/user.model';
import { Loader } from '../../../shared/components/loader/loader';

@Component({
  selector: 'app-users-manage',
  standalone: true,
  imports: [CommonModule, Loader],
  templateUrl: './users-manage.html',
  styleUrl: './users-manage.css'
})
export class UsersManage implements OnInit {
  users = signal<User[]>([]);
  isLoading = signal(true);

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.get<any>('admin/users').subscribe({
      next: (res) => {
        this.users.set(res.data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  restrictUser(id: string): void {
    if (!confirm('Restrict this user?')) return;
    this.api.patch(`admin/users/${id}/restrict`, {}).subscribe({
      next: () => this.ngOnInit()
    });
  }

  approveSeller(id: string): void {
    this.api.patch(`admin/sellers/${id}/approve`, {}).subscribe({
      next: () => this.ngOnInit()
    });
  }
}