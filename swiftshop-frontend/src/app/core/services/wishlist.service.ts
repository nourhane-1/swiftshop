import { Injectable, signal } from '@angular/core';
import { ApiService } from './api.service';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
  wishlist = signal<string[]>([]);

  constructor(private api: ApiService, private storage: StorageService) {
    const user = this.storage.getUser();
    if (user?.wishlist) this.wishlist.set(user.wishlist);
  }

  isInWishlist(productId: string): boolean {
    return this.wishlist().includes(productId);
  }

  toggleWishlist(productId: string) {
    return this.api.post<{ success: boolean; data: any }>('users/wishlist/toggle', { productId });
  }
}