import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../../core/services/product.service';
import { ApiService } from '../../../core/services/api.service';
import { Product } from '../../../core/models/product.model';
import { ProductCard } from '../../../shared/components/product-card/product-card';
import { Loader } from '../../../shared/components/loader/loader';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCard, Loader],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList implements OnInit {
  products = signal<Product[]>([]);
  categories = signal<any[]>([]);
  isLoading = signal(true);
  total = signal(0);

  searchTerm = '';
  selectedCategory = '';
  minPrice: number | null = null;
  maxPrice: number | null = null;

  constructor(
    private productService: ProductService,
    private api: ApiService
  ) {}

  ngOnInit(): void {
    this.api.get<any>('categories').subscribe({
      next: (res) => this.categories.set(res.data)
    });
    this.fetchProducts();
  }

  fetchProducts(): void {
    this.isLoading.set(true);
    this.productService.getProducts({
      search: this.searchTerm || undefined,
      category: this.selectedCategory || undefined,
      minPrice: this.minPrice || undefined,
      maxPrice: this.maxPrice || undefined
    }).subscribe({
      next: (res) => {
        this.products.set(res.data.products);
        this.total.set(res.data.total);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  onSearch(): void {
    this.fetchProducts();
  }

  onCategoryChange(): void {
    this.fetchProducts();
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.selectedCategory = '';
    this.minPrice = null;
    this.maxPrice = null;
    this.fetchProducts();
  }
}