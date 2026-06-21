import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { CartService } from '../../../core/services/cart.service';
import { ThemeService } from '../../../core/services/theme.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar implements OnInit {
  constructor(
    public authService: AuthService,
    public cartService: CartService,
    public themeService: ThemeService
  ) {}

  ngOnInit(): void {
    this.cartService.getCart().subscribe({
      next: (res) => {
        this.cartService.cartCount.set(res.data?.items?.length || 0);
      }
    });
  }

  onLogout(): void {
    this.authService.logout();
  }
}