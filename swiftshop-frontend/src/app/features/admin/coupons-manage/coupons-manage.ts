import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { Loader } from '../../../shared/components/loader/loader';

@Component({
  selector: 'app-coupons-manage',
  standalone: true,
  imports: [CommonModule, FormsModule, Loader],
  templateUrl: './coupons-manage.html',
  styleUrl: './coupons-manage.css'
})
export class CouponsManage implements OnInit {
  coupons = signal<any[]>([]);
  isLoading = signal(true);
  showForm = signal(false);
  isSubmitting = signal(false);

  form = {
    code: '', type: 'percentage', value: 0,
    minOrderAmount: 0, expiryDate: '', usageLimit: null as number | null
  };

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.get<any>('coupons').subscribe({
      next: (res) => {
        this.coupons.set(res.data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  onSubmit(): void {
    this.isSubmitting.set(true);
    this.api.post<any>('coupons', this.form).subscribe({
      next: () => {
        this.isSubmitting.set(false);
        this.showForm.set(false);
        this.form = { code: '', type: 'percentage', value: 0, minOrderAmount: 0, expiryDate: '', usageLimit: null };
        this.ngOnInit();
      },
      error: () => this.isSubmitting.set(false)
    });
  }
}