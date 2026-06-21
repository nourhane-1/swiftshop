import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { Loader } from '../../../shared/components/loader/loader';

@Component({
  selector: 'app-banners-manage',
  standalone: true,
  imports: [CommonModule, FormsModule, Loader],
  templateUrl: './banners-manage.html',
  styleUrl: './banners-manage.css'
})
export class BannersManage implements OnInit {
  banners = signal<any[]>([]);
  isLoading = signal(true);
  showForm = signal(false);
  editingId = signal<string | null>(null);

  form = {
    title: '',
    subtitle: '',
    buttonText: 'Shop Now',
    buttonLink: '/products',
    bgColor: 'from-indigo-600 to-purple-700',
    order: 0
  };

  bgOptions = [
    { label: 'Indigo → Purple', value: 'from-indigo-600 to-purple-700' },
    { label: 'Blue → Cyan', value: 'from-blue-600 to-cyan-500' },
    { label: 'Green → Teal', value: 'from-green-600 to-teal-500' },
    { label: 'Orange → Red', value: 'from-orange-500 to-red-600' },
    { label: 'Pink → Purple', value: 'from-pink-500 to-purple-600' },
  ];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadBanners();
  }

  loadBanners(): void {
    this.api.get<any>('banners').subscribe({
      next: (res) => {
        this.banners.set(res.data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  editBanner(banner: any): void {
    this.editingId.set(banner._id);
    this.form = {
      title: banner.title,
      subtitle: banner.subtitle || '',
      buttonText: banner.buttonText,
      buttonLink: banner.buttonLink,
      bgColor: banner.bgColor,
      order: banner.order
    };
    this.showForm.set(true);
  }

  onSubmit(): void {
    const id = this.editingId();
    const request = id
      ? this.api.patch<any>(`banners/${id}`, this.form)
      : this.api.post<any>('banners', this.form);

    request.subscribe({
      next: () => {
        this.showForm.set(false);
        this.editingId.set(null);
        this.form = { title: '', subtitle: '', buttonText: 'Shop Now', buttonLink: '/products', bgColor: 'from-indigo-600 to-purple-700', order: 0 };
        this.loadBanners();
      }
    });
  }

  deleteBanner(id: string): void {
    if (!confirm('Delete this banner?')) return;
    this.api.delete(`banners/${id}`).subscribe({
      next: () => this.loadBanners()
    });
  }

  cancelForm(): void {
    this.showForm.set(false);
    this.editingId.set(null);
    this.form = { title: '', subtitle: '', buttonText: 'Shop Now', buttonLink: '/products', bgColor: 'from-indigo-600 to-purple-700', order: 0 };
  }
}