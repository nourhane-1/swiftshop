import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { Loader } from '../../../shared/components/loader/loader';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, Loader],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  stats = signal({ users: 0, orders: 0, products: 0 });
  isLoading = signal(true);

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    Promise.all([
      this.api.get<any>('admin/users').toPromise(),
      this.api.get<any>('admin/orders').toPromise(),
      this.api.get<any>('products').toPromise()
    ]).then(([users, orders, products]) => {
      this.stats.set({
        users: users?.data?.length || 0,
        orders: orders?.data?.length || 0,
        products: products?.data?.total || 0
      });
      this.isLoading.set(false);
    }).catch(() => this.isLoading.set(false));
  }
}