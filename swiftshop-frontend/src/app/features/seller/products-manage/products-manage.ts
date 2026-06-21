import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { Product } from '../../../core/models/product.model';
import { Loader } from '../../../shared/components/loader/loader';

@Component({
  selector: 'app-products-manage',
  standalone: true,
  imports: [CommonModule, FormsModule, Loader],
  templateUrl: './products-manage.html',
  styleUrl: './products-manage.css'
})
export class ProductsManage implements OnInit {
  products = signal<Product[]>([]);
  isLoading = signal(true);
  showForm = signal(false);
  isSubmitting = signal(false);
  categories = signal<any[]>([]);

  form = {
    name: '', slug: '', description: '',
    price: 0, stock: 0, category: ''
  };

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadProducts();
    this.api.get<any>('categories').subscribe({
      next: (res) => this.categories.set(res.data)
    });
  }

  loadProducts(): void {
    this.isLoading.set(true);
    this.api.get<any>('sellers/my-products').subscribe({
      next: (res) => {
        this.products.set(res.data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  generateSlug(): void {
    this.form.slug = this.form.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  }

  onSubmit(): void {
    this.isSubmitting.set(true);
    this.api.post<any>('products', this.form).subscribe({
      next: () => {
        this.isSubmitting.set(false);
        this.showForm.set(false);
        this.form = { name: '', slug: '', description: '', price: 0, stock: 0, category: '' };
        this.loadProducts();
      },
      error: () => this.isSubmitting.set(false)
    });
  }

  deleteProduct(id: string): void {
    if (!confirm('Are you sure?')) return;
    this.api.delete(`products/${id}`).subscribe({
      next: () => this.loadProducts()
    });
  }
}