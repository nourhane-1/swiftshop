import { Component, OnInit, OnDestroy, signal, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { ApiService } from '../../core/services/api.service';
import { StripeService } from '../../core/services/stripe.service';
import { CartData } from '../../core/models/cart.model';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class Checkout implements OnInit, OnDestroy {
  cart = signal<CartData | null>(null);
  isLoading = signal(true);
  isSubmitting = signal(false);
  errorMessage = signal('');
  currentStep = signal(1);
  stripeReady = signal(false);

  // Shipping
  street = '';
  city = '';
  country = 'Egypt';
  phone = '';

  // Payment
  paymentMethod: 'card' | 'paypal' | 'cod' | 'wallet' = 'cod';

  // Coupon
  couponCode = '';
  couponLoading = signal(false);
  couponError = signal('');
  couponDiscount = signal(0);
  couponApplied = signal(false);

  private orderId: string | null = null;

  constructor(
    private cartService: CartService,
    private api: ApiService,
    private stripeService: StripeService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cartService.getCart().subscribe({
      next: (res) => {
        this.cart.set(res.data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  ngOnDestroy(): void {
    this.stripeService.unmountCard();
  }

  onPaymentMethodChange(): void {
    if (this.paymentMethod === 'card') {
      setTimeout(() => {
        this.stripeService.mountCard('stripe-card-element');
        this.stripeReady.set(true);
      }, 100);
    } else {
      this.stripeService.unmountCard();
      this.stripeReady.set(false);
    }
  }

  getProductName(item: any): string {
    return typeof item.productId === 'object' ? item.productId.name : '';
  }

  getProductImage(item: any): string {
    return typeof item.productId === 'object' ? item.productId.images?.[0] || '' : '';
  }

  getSubtotal(): number {
    return this.cart()?.items.reduce((sum, item) => sum + item.priceAtAdd * item.quantity, 0) ?? 0;
  }

  getTotal(): number {
    return this.getSubtotal() + 30 - this.couponDiscount();
  }

  applyCoupon(): void {
    if (!this.couponCode.trim()) return;
    this.couponLoading.set(true);
    this.couponError.set('');

    this.api.post<any>('coupons/validate', {
      code: this.couponCode,
      orderAmount: this.getSubtotal()
    }).subscribe({
      next: (res) => {
        this.couponDiscount.set(res.data.discount);
        this.couponApplied.set(true);
        this.couponLoading.set(false);
      },
      error: (err) => {
        this.couponError.set(err.error?.message || 'Invalid coupon');
        this.couponLoading.set(false);
        this.couponApplied.set(false);
        this.couponDiscount.set(0);
      }
    });
  }

  removeCoupon(): void {
    this.couponCode = '';
    this.couponDiscount.set(0);
    this.couponApplied.set(false);
    this.couponError.set('');
  }

  nextStep(): void {
    if (!this.street || !this.city || !this.country || !this.phone) {
      this.errorMessage.set('Please fill in all shipping details.');
      return;
    }
    this.errorMessage.set('');
    this.currentStep.set(2);
  }

  async onSubmit(): Promise<void> {
    this.isSubmitting.set(true);
    this.errorMessage.set('');

    try {
      // إنشاء الطلب أولاً
      const orderRes = await this.api.post<any>('orders/checkout', {
        shippingAddress: { street: this.street, city: this.city, country: this.country, phone: this.phone },
        paymentMethod: this.paymentMethod,
        couponCode: this.couponApplied() ? this.couponCode : null
      }).toPromise();

      const order = orderRes.data;
      this.orderId = order._id;

      // لو الدفع بكارت — اشتغل مع Stripe
      if (this.paymentMethod === 'card') {
        const intentRes = await this.stripeService.createPaymentIntent(order._id).toPromise();
        const { clientSecret } = intentRes!.data;

        const stripeResult = await this.stripeService.confirmPayment(clientSecret);

        if (!stripeResult.success) {
          this.errorMessage.set(stripeResult.error || 'Payment failed');
          this.isSubmitting.set(false);
          return;
        }

        // تأكيد الدفع في الباك إند
        await this.stripeService.confirmPaymentInBackend(
          order._id,
          stripeResult.paymentIntentId!
        ).toPromise();
      }

      this.cartService.cartCount.set(0);
      this.router.navigate(['/orders', order._id]);

    } catch (err: any) {
      this.isSubmitting.set(false);
      this.errorMessage.set(err?.error?.message || 'Order failed. Please try again.');
    }
  }
}