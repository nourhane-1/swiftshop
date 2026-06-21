import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { ProductCard } from '../../shared/components/product-card/product-card';
import { Loader } from '../../shared/components/loader/loader';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule, RouterLink, ProductCard, Loader],
  templateUrl: './wishlist.html',
  styleUrl: './wishlist.css'
})
export class Wishlist implements OnInit {
  products = signal<Product[]>([]);
  isLoading = signal(true);

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.get<{ success: boolean; data: Product[] }>('users/wishlist').subscribe({
      next: (res) => {
        this.products.set(res.data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }
}