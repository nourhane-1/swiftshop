import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../core/services/api.service';
import { Order } from '../../../core/models/order.model';
import { Loader } from '../../../shared/components/loader/loader';

@Component({
  selector: 'app-orders-manage',
  standalone: true,
  imports: [CommonModule, Loader],
  templateUrl: './orders-manage.html',
  styleUrl: './orders-manage.css'
})
export class OrdersManage implements OnInit {
  orders = signal<Order[]>([]);
  isLoading = signal(true);

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.get<any>('sellers/my-orders').subscribe({
      next: (res) => {
        this.orders.set(res.data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  updateStatus(orderId: string, status: string): void {
    this.api.patch(`orders/${orderId}/status`, { orderStatus: status }).subscribe({
      next: () => this.ngOnInit()
    });
  }

  getStatusColor(status: string): string {
    const colors: Record<string, string> = {
      placed: 'bg-blue-100 text-blue-700',
      processing: 'bg-yellow-100 text-yellow-700',
      shipped: 'bg-purple-100 text-purple-700',
      delivered: 'bg-green-100 text-green-700',
      cancelled: 'bg-red-100 text-red-700'
    };
    return colors[status] || 'bg-gray-100 text-gray-700';
  }
}