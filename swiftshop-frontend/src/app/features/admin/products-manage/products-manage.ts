import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../core/services/api.service';
import { Product } from '../../../core/models/product.model';
import { Loader } from '../../../shared/components/loader/loader';

@Component({
  selector: 'app-products-manage',
  standalone: true,
  imports: [CommonModule, Loader],
  templateUrl: './products-manage.html',
  styleUrl: './products-manage.css'
})
export class ProductsManage implements OnInit {
  products = signal<Product[]>([]);
  isLoading = signal(true);

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.get<any>('products').subscribe({
      next: (res) => {
        this.products.set(res.data.products);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  deleteProduct(id: string): void {
    if (!confirm('Delete this product?')) return;
    this.api.delete(`products/${id}`).subscribe({
      next: () => this.ngOnInit()
    });
  }
}