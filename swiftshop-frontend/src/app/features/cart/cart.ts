import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { CartData, CartItem } from '../../core/models/cart.model';
import { Loader } from '../../shared/components/loader/loader';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink, Loader],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart implements OnInit {
  cart = signal<CartData | null>(null);
  isLoading = signal(true);

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {
    this.isLoading.set(true);
    this.cartService.getCart().subscribe({
      next: (res) => {
        this.cart.set(res.data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  getProductName(item: CartItem): string {
    return typeof item.productId === 'object' ? (item.productId as any).name : '';
  }

  getProductImage(item: CartItem): string {
    return typeof item.productId === 'object' ? (item.productId as any).images?.[0] || '' : '';
  }

  updateQuantity(itemId: string, quantity: number): void {
    if (quantity < 1) return;
    this.cartService.updateItem(itemId, quantity).subscribe({
      next: (res) => this.cart.set(res.data)
    });
  }

  removeItem(itemId: string): void {
    this.cartService.removeItem(itemId).subscribe({
      next: (res) => this.cart.set(res.data)
    });
  }

  getSubtotal(): number {
    return this.cart()?.items.reduce((sum, item) => sum + item.priceAtAdd * item.quantity, 0) ?? 0;
  }
}