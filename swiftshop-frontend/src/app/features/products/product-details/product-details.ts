import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../../core/services/product.service';
import { CartService } from '../../../core/services/cart.service';
import { ReviewService } from '../../../core/services/review.service';
import { AuthService } from '../../../core/services/auth.service';
import { Product } from '../../../core/models/product.model';
import { Loader } from '../../../shared/components/loader/loader';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, Loader],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails implements OnInit {
  product = signal<Product | null>(null);
  reviews = signal<any[]>([]);
  isLoading = signal(true);
  addingToCart = signal(false);
  cartSuccess = signal(false);
  isSubmittingReview = signal(false);
  reviewSuccess = signal(false);
  quantity = 1;

  newReview = { rating: 5, comment: '' };
  hoveredStar = 0;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService,
    private reviewService: ReviewService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.productService.getProductById(id).subscribe({
      next: (res) => {
        this.product.set(res.data);
        this.isLoading.set(false);
        this.loadReviews();
      },
      error: () => this.isLoading.set(false)
    });
  }

  loadReviews(): void {
    this.reviewService.getProductReviews(this.product()!._id).subscribe({
      next: (res) => this.reviews.set(res.data)
    });
  }

  getCategoryName(): string {
    const cat = this.product()?.category;
    return typeof cat === 'object' ? (cat as any).name : '';
  }

  addToCart(): void {
    if (!this.product()) return;
    this.addingToCart.set(true);
    this.cartService.addItem(this.product()!._id, this.quantity).subscribe({
      next: (res) => {
        this.addingToCart.set(false);
        this.cartSuccess.set(true);
        this.cartService.cartCount.set(res.data.items.length);
        setTimeout(() => this.cartSuccess.set(false), 2000);
      },
      error: () => this.addingToCart.set(false)
    });
  }

  setRating(rating: number): void {
    this.newReview.rating = rating;
  }

  submitReview(): void {
    if (!this.newReview.comment.trim()) return;
    this.isSubmittingReview.set(true);

    this.reviewService.addReview({
      productId: this.product()!._id,
      rating: this.newReview.rating,
      comment: this.newReview.comment
    }).subscribe({
      next: () => {
        this.isSubmittingReview.set(false);
        this.reviewSuccess.set(true);
        this.newReview = { rating: 5, comment: '' };
        this.loadReviews();
        setTimeout(() => this.reviewSuccess.set(false), 3000);
      },
      error: () => this.isSubmittingReview.set(false)
    });
  }

  getStars(rating: number): number[] {
    return [1, 2, 3, 4, 5];
  }

  getReviewerName(review: any): string {
    return typeof review.userId === 'object' ? review.userId.name : 'User';
  }

  getReviewerInitial(review: any): string {
    return this.getReviewerName(review).charAt(0).toUpperCase();
  }
}