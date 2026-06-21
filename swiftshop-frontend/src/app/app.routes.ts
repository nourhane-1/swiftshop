import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
{
  path: '',
  canActivate: [authGuard],
  loadComponent: () => import('./features/home/home').then(m => m.Home)
},

  {
    path: 'auth/login',
    loadComponent: () => import('./features/auth/login/login').then(m => m.Login)
  },
  {
    path: 'auth/register',
    loadComponent: () => import('./features/auth/register/register').then(m => m.Register)
  },

  {
    path: 'products',
    loadComponent: () => import('./features/products/product-list/product-list').then(m => m.ProductList)
  },
  {
    path: 'products/:id',
    loadComponent: () => import('./features/products/product-details/product-details').then(m => m.ProductDetails)
  },

  {
    path: 'cart',
    loadComponent: () => import('./features/cart/cart').then(m => m.Cart)
  },
  {
    path: 'checkout',
    loadComponent: () => import('./features/checkout/checkout').then(m => m.Checkout)
  },

  {
    path: 'orders',
    canActivate: [authGuard],
    loadComponent: () => import('./features/orders/order-list/order-list').then(m => m.OrderList)
  },
  {
    path: 'orders/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./features/orders/order-details/order-details').then(m => m.OrderDetails)
  },
  {
    path: 'profile',
    canActivate: [authGuard],
    loadComponent: () => import('./features/profile/profile').then(m => m.Profile)
  },
  {
    path: 'wishlist',
    canActivate: [authGuard],
    loadComponent: () => import('./features/wishlist/wishlist').then(m => m.Wishlist)
  },

  {
    path: 'seller',
    canActivate: [authGuard, roleGuard(['seller', 'admin'])],
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./features/seller/dashboard/dashboard').then(m => m.Dashboard)
      },
      {
        path: 'products',
        loadComponent: () => import('./features/seller/products-manage/products-manage').then(m => m.ProductsManage)
      },
      {
        path: 'orders',
        loadComponent: () => import('./features/seller/orders-manage/orders-manage').then(m => m.OrdersManage)
      },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },

 
  {
    path: 'admin',
    canActivate: [authGuard, roleGuard(['admin'])],
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./features/admin/dashboard/dashboard').then(m => m.Dashboard)
      },
      {
        path: 'users',
        loadComponent: () => import('./features/admin/users-manage/users-manage').then(m => m.UsersManage)
      },
      {
        path: 'products',
        loadComponent: () => import('./features/admin/products-manage/products-manage').then(m => m.ProductsManage)
      },
      {
        path: 'orders',
        loadComponent: () => import('./features/admin/orders-manage/orders-manage').then(m => m.OrdersManage)
      },
      
      {
        path: 'coupons',
        loadComponent: () => import('./features/admin/coupons-manage/coupons-manage').then(m => m.CouponsManage)
      },
      {
  path: 'banners',
  loadComponent: () => import('./features/admin/banners-manage/banners-manage').then(m => m.BannersManage)
},
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },


  { path: '**', redirectTo: '' }
];