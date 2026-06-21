export interface OrderItem {
  productId: string;
  sellerId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  _id: string;
  orderNumber: string;
  userId?: string;
  items: OrderItem[];
  shippingAddress: {
    street: string;
    city: string;
    country: string;
    phone: string;
  };
  paymentMethod: 'card' | 'paypal' | 'cod' | 'wallet';
  paymentStatus: 'pending' | 'paid' | 'failed';
  orderStatus: 'placed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  createdAt: string;
}