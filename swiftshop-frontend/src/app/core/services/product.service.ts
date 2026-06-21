import { Injectable } from '@angular/core';
import { HttpParams } from '@angular/common/http';
import { ApiService } from './api.service';
import { ProductsResponse, Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  constructor(private api: ApiService) {}

  getProducts(filters: {
    search?: string;
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    page?: number
  } = {}) {
    let params: any = {};
    if (filters.search) params['search'] = filters.search;
    if (filters.category) params['category'] = filters.category;
    if (filters.minPrice) params['minPrice'] = filters.minPrice;
    if (filters.maxPrice) params['maxPrice'] = filters.maxPrice;
    if (filters.page) params['page'] = filters.page;

    return this.api.get<{ success: boolean; data: ProductsResponse }>('products', params);
  }

  getProductById(id: string) {
    return this.api.get<{ success: boolean; data: Product }>(`products/${id}`);
  }
}