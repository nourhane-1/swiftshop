import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { ApiService } from '../../core/services/api.service';
import { Product } from '../../core/models/product.model';
import { ProductCard } from '../../shared/components/product-card/product-card';
import { Loader } from '../../shared/components/loader/loader';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, ProductCard, Loader],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  featuredProducts = signal<Product[]>([]);
  banners = signal<any[]>([]);
  activeBannerIndex = signal(0);
  isLoading = signal(true);

  constructor(
    private productService: ProductService,
    private api: ApiService
  ) {}

  ngOnInit(): void {
    this.api.get<any>('banners/public').subscribe({
      next: (res) => this.banners.set(res.data)
    });

    this.productService.getProducts({ page: 1 }).subscribe({
      next: (res) => {
        this.featuredProducts.set(res.data.products.slice(0, 8));
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });

    // Auto slide كل 4 ثواني
    setInterval(() => {
      if (this.banners().length > 1) {
        this.activeBannerIndex.set(
          (this.activeBannerIndex() + 1) % this.banners().length
        );
      }
    }, 4000);
  }
}