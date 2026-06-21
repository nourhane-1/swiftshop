export interface Product {
  _id: string;
  sellerId: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  discountPrice?: number;
  category: { _id: string; name: string; slug: string } | string;
  images: string[];
  stock: number;
  ratingAvg: number;
  ratingCount: number;
  isActive: boolean;
  createdAt: string;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  page: number;
  pages: number;
}