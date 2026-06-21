import { Injectable } from '@angular/core';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class ReviewService {
  constructor(private api: ApiService) {}

  getProductReviews(productId: string) {
    return this.api.get<{ success: boolean; data: any[] }>(`reviews/product/${productId}`);
  }

  addReview(data: { productId: string; rating: number; comment: string }) {
    return this.api.post<{ success: boolean; data: any }>('reviews', data);
  }
}