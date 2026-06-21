import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ApiService } from '../../core/services/api.service';
import { StorageService } from '../../core/services/storage.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile implements OnInit {
  activeTab = signal<'info' | 'addresses' | 'password'>('info');
  isLoading = signal(false);
  successMessage = signal('');
  errorMessage = signal('');

  // Profile
  name = '';
  phone = '';

  // Password
  currentPassword = '';
  newPassword = '';
  confirmPassword = '';

  // Address
  addresses = signal<any[]>([]);
  showAddressForm = signal(false);
  newAddress = { label: '', street: '', city: '', country: 'Egypt', isDefault: false };

  constructor(
    public authService: AuthService,
    private api: ApiService,
    private storage: StorageService
  ) {}

  ngOnInit(): void {
    const user = this.authService.currentUser();
    if (user) {
      this.name = user.name;
      this.phone = user.phone || '';
    }
    this.loadProfile();
  }

  loadProfile(): void {
    this.api.get<any>('users/profile').subscribe({
      next: (res) => {
        this.addresses.set(res.data.addresses || []);
        this.name = res.data.name;
        this.phone = res.data.phone || '';
      }
    });
  }

  updateProfile(): void {
    this.isLoading.set(true);
    this.clearMessages();
    this.api.patch<any>('users/profile', { name: this.name, phone: this.phone }).subscribe({
      next: (res) => {
        this.isLoading.set(false);
        this.successMessage.set('Profile updated successfully!');
        this.storage.setUser(res.data);
        this.authService.currentUser.set(res.data);
      },
      error: (err) => {
        this.isLoading.set(false);
        this.errorMessage.set(err.error?.message || 'Update failed');
      }
    });
  }

  changePassword(): void {
    if (this.newPassword !== this.confirmPassword) {
      this.errorMessage.set('Passwords do not match');
      return;
    }
    if (this.newPassword.length < 6) {
      this.errorMessage.set('Password must be at least 6 characters');
      return;
    }
    this.isLoading.set(true);
    this.clearMessages();
    this.api.patch<any>('users/change-password', {
      currentPassword: this.currentPassword,
      newPassword: this.newPassword
    }).subscribe({
      next: () => {
        this.isLoading.set(false);
        this.successMessage.set('Password changed successfully!');
        this.currentPassword = '';
        this.newPassword = '';
        this.confirmPassword = '';
      },
      error: (err) => {
        this.isLoading.set(false);
        this.errorMessage.set(err.error?.message || 'Failed to change password');
      }
    });
  }

  addAddress(): void {
    this.api.post<any>('users/addresses', this.newAddress).subscribe({
      next: (res) => {
        this.addresses.set(res.data);
        this.showAddressForm.set(false);
        this.newAddress = { label: '', street: '', city: '', country: 'Egypt', isDefault: false };
        this.successMessage.set('Address added!');
      }
    });
  }

  deleteAddress(addressId: string): void {
    this.api.delete<any>(`users/addresses/${addressId}`).subscribe({
      next: (res) => this.addresses.set(res.data)
    });
  }

  clearMessages(): void {
    this.successMessage.set('');
    this.errorMessage.set('');
  }

  setTab(tab: 'info' | 'addresses' | 'password'): void {
    this.activeTab.set(tab);
    this.clearMessages();
  }
}