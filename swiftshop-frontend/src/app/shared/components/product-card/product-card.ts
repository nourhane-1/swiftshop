import { Component, Input, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../../core/models/product.model';
import { WishlistService } from '../../../core/services/wishlist.service';
import { AuthService } from '../../../core/services/auth.service';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css'
})
export class ProductCard implements OnInit {
  @Input({ required: true }) product!: Product;
  isWishlisted = signal(false);
  addingToCart = signal(false);
  cartSuccess = signal(false);

  constructor(
    private wishlistService: WishlistService,
    private cartService: CartService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.isWishlisted.set(this.wishlistService.isInWishlist(this.product._id));
  }

  toggleWishlist(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    if (!this.authService.currentUser()) return;

    this.wishlistService.toggleWishlist(this.product._id).subscribe({
      next: (res) => {
        const inList = res.data.includes(this.product._id);
        this.isWishlisted.set(inList);
        this.wishlistService.wishlist.set(res.data);
      }
    });
  }

  addToCart(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    if (this.product.stock === 0) return;

    this.addingToCart.set(true);
    this.cartService.addItem(this.product._id, 1).subscribe({
      next: (res) => {
        this.addingToCart.set(false);
        this.cartSuccess.set(true);
        this.cartService.cartCount.set(res.data.items.length);
        setTimeout(() => this.cartSuccess.set(false), 2000);
      },
      error: () => this.addingToCart.set(false)
    });
  }
}