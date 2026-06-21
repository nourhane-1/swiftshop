import { Injectable, signal } from '@angular/core';
import { loadStripe, Stripe, StripeElements, StripeCardElement } from '@stripe/stripe-js';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class StripeService {
  private stripe: Stripe | null = null;
  private elements: StripeElements | null = null;
  private cardElement: StripeCardElement | null = null;
  isReady = signal(false);

  constructor(private api: ApiService) {
    this.initStripe();
  }

  private async initStripe(): Promise<void> {
this.stripe = await loadStripe('pk_test_51TUmRWKsb2vPMLvGOjhH2FpHh9LjNfwsuUZqkpcsMejymXaQzMdVfYCJ7jlCms5ZQgtv8UUsX8M2UUpwLoI1SWxX00A14tXOb5');    this.isReady.set(true);
  }

  mountCard(elementId: string): void {
    if (!this.stripe) return;
    this.elements = this.stripe.elements();
    this.cardElement = this.elements.create('card', {
      style: {
        base: {
          fontSize: '16px',
          color: '#374151',
          fontFamily: 'Arial, sans-serif',
          '::placeholder': { color: '#9ca3af' }
        }
      }
    });
    this.cardElement.mount(`#${elementId}`);
  }

  unmountCard(): void {
    if (this.cardElement) {
      this.cardElement.unmount();
      this.cardElement = null;
    }
  }

  createPaymentIntent(orderId: string) {
    return this.api.post<{ success: boolean; data: { clientSecret: string; orderId: string } }>(
      'payments/create-intent',
      { orderId }
    );
  }

  async confirmPayment(clientSecret: string): Promise<{ success: boolean; error?: string; paymentIntentId?: string }> {
    if (!this.stripe || !this.cardElement) {
      return { success: false, error: 'Stripe not initialized' };
    }

    const result = await this.stripe.confirmCardPayment(clientSecret, {
      payment_method: { card: this.cardElement }
    });

    if (result.error) {
      return { success: false, error: result.error.message };
    }

    return {
      success: true,
      paymentIntentId: result.paymentIntent?.id
    };
  }

  confirmPaymentInBackend(orderId: string, paymentIntentId: string) {
    return this.api.post<any>('payments/confirm', { orderId, paymentIntentId });
  }
}