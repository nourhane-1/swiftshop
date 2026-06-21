import { Injectable, signal } from '@angular/core';
import { ApiService } from './api.service';
import { CartData } from '../models/cart.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  cartCount = signal<number>(0);

  constructor(private api: ApiService) {}

  getSessionId(): string {
    let id = localStorage.getItem('session_id');
    if (!id) {
      id = 'sess_' + Date.now() + '_' + Math.random().toString(36).slice(2);
      localStorage.setItem('session_id', id);
    }
    return id;
  }

  getCart() {
    return this.api.get<{ success: boolean; data: CartData }>('cart');
  }

  addItem(productId: string, quantity: number = 1) {
    return this.api.post<{ success: boolean; data: CartData }>('cart/items', { productId, quantity });
  }

  updateItem(itemId: string, quantity: number) {
    return this.api.patch<{ success: boolean; data: CartData }>(`cart/items/${itemId}`, { quantity });
  }

  removeItem(itemId: string) {
    return this.api.delete<{ success: boolean; data: CartData }>(`cart/items/${itemId}`);
  }
}