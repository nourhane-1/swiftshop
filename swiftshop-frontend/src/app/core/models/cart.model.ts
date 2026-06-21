import { Product } from './product.model';

export interface CartItem {
  _id: string;
  productId: Product | string;
  quantity: number;
  priceAtAdd: number;
}

export interface CartData {
  _id?: string;
  items: CartItem[];
}