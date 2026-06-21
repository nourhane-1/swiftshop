# 🛍️ SwiftShop — Full Stack E-Commerce Platform

SwiftShop is a full-featured e-commerce web application built with Angular, Node.js, Express, and MongoDB.

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Angular 19 + Tailwind CSS |
| Backend | Node.js + Express.js |
| Database | MongoDB (Atlas) |
| Auth | JWT (JSON Web Tokens) |
| Payment | Stripe |
| Email | Nodemailer + Mailtrap |

---

## ✨ Features

### 👤 User Management
- Register & Login with JWT authentication
- Multi-role system (Customer, Seller, Admin)
- Profile management (name, phone, addresses)
- Change password
- Wishlist & Favorites
- Order history

### 📦 Product Management
- Product listings with images, descriptions, and prices
- Categories with filtering
- Search by name
- Filter by price range & category
- Stock availability tracking
- Ratings & Reviews

### 🛒 Shopping Cart & Checkout
- Add/remove items from cart
- Quantity adjustment
- Guest checkout support
- Multiple payment methods (Credit Card via Stripe, PayPal, COD, Wallet)
- Apply promo codes & discounts
- Order summary with price breakdown

### 📋 Order Management
- Order placement & confirmation
- Order tracking with status updates
- Email notifications on order confirmation

### 💳 Payment Integration
- Stripe payment gateway integration
- Cash on Delivery
- Wallet & PayPal options

### ⚙️ Admin Panel
- User management (restrict/approve)
- Product & category management
- Order & shipping management
- Coupon & discount management
- Homepage banner management

### 🏪 Seller Dashboard
- Seller registration & profile
- Product listing & inventory management
- Order processing & status updates

### 🎨 UI/UX
- Dark Mode support
- Responsive design
- Dynamic homepage banners (managed by Admin)

---

## 📁 Project Structure
swiftshop/

├── swiftshop-backend/          ← Node.js + Express API

│   ├── src/

│   │   ├── config/             ← Database config

│   │   ├── modules/            ← Feature modules

│   │   │   ├── auth/

│   │   │   ├── users/

│   │   │   ├── products/

│   │   │   ├── categories/

│   │   │   ├── cart/

│   │   │   ├── orders/

│   │   │   ├── payments/

│   │   │   ├── reviews/

│   │   │   ├── coupons/

│   │   │   ├── notifications/

│   │   │   ├── sellers/

│   │   │   └── admin/

│   │   ├── middlewares/

│   │   └── utils/

│   └── package.json

│

└── swiftshop-frontend/         ← Angular 19 App

├── src/

│   ├── app/

│   │   ├── core/           ← Guards, Interceptors, Services

│   │   ├── shared/         ← Reusable Components

│   │   └── features/       ← Pages

│   │       ├── auth/

│   │       ├── home/

│   │       ├── products/

│   │       ├── cart/

│   │       ├── checkout/

│   │       ├── orders/

│   │       ├── profile/

│   │       ├── wishlist/

│   │       ├── seller/

│   │       └── admin/

└── package.json

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)
- Angular CLI

### Backend Setup

```bash
cd swiftshop-backend
npm install
```

Create `.env` file:
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

JWT_EXPIRES_IN=7d

CLIENT_URL=http://localhost:4200

STRIPE_SECRET_KEY=your_stripe_secret_key

SMTP_HOST=your_smtp_host

SMTP_PORT=587

SMTP_USER=your_email

SMTP_PASS=your_password

```bash
# Seed the database with sample data
npm run seed

# Start development server
npm run dev
```

### Frontend Setup

```bash
cd swiftshop-frontend
npm install
ng serve
```

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |
| GET | /api/products | Get all products |
| GET | /api/products/:id | Get product by ID |
| GET | /api/categories | Get all categories |
| POST | /api/cart/items | Add item to cart |
| POST | /api/orders/checkout | Place order |
| GET | /api/orders/my-orders | Get user orders |
| POST | /api/coupons/validate | Validate coupon |
| GET | /api/admin/users | Get all users (Admin) |
| GET | /api/sellers/my-products | Get seller products |

---

## 👥 Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@swiftshop.com  | admin123 |
| Seller | seller@swiftshop.com | 123456 |

---

## 🎓 Project Info

- **Project Name:** SwiftShop
- **Type:** Full Stack E-Commerce Web Application
- **Frontend:** Angular 19 + Tailwind CSS
- **Backend:** Node.js + Express.js
- **Database:** MongoDB Atlas