export interface User {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'customer' | 'seller' | 'admin';
  isVerified: boolean;
  isActive: boolean;
  wishlist: string[];
  addresses: Address[];
  createdAt: string;
}

export interface Address {
  _id?: string;
  label: string;
  street: string;
  city: string;
  country: string;
  isDefault: boolean;
}

export interface AuthResponse {
  user: User;
  token: string;
}