const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const morgan = require('morgan');

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));

// ⚠️ Stripe webhook لازم يكون قبل express.json()
app.post('/api/webhooks/stripe', express.raw({ type: 'application/json' }), async (req, res) => {
  const Stripe = require('stripe');
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const sig = req.headers['stripe-signature'];

  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === 'payment_intent.succeeded') {
    const paymentIntent = event.data.object;
    const orderId = paymentIntent.metadata.orderId;
    const Order = require('./modules/orders/order.model');
    await Order.findByIdAndUpdate(orderId, { paymentStatus: 'paid' });
    console.log('Payment succeeded for order:', orderId);
  }

  res.json({ received: true });
});

app.use(express.json());
app.use(cookieParser());
app.use(morgan('dev'));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'SwiftShop API is running' });
});

const authRoutes = require('./modules/auth/auth.routes');
app.use('/api/auth', authRoutes);

const categoryRoutes = require('./modules/categories/category.routes');
app.use('/api/categories', categoryRoutes);

const productRoutes = require('./modules/products/product.routes');
app.use('/api/products', productRoutes);

const cartRoutes = require('./modules/cart/cart.routes');
app.use('/api/cart', cartRoutes);

const orderRoutes = require('./modules/orders/order.routes');
app.use('/api/orders', orderRoutes);

const paymentRoutes = require('./modules/payments/payment.routes');
app.use('/api/payments', paymentRoutes);

const reviewRoutes = require('./modules/reviews/review.routes');
app.use('/api/reviews', reviewRoutes);

const couponRoutes = require('./modules/coupons/coupon.routes');
app.use('/api/coupons', couponRoutes);

const sellerRoutes = require('./modules/sellers/seller.routes');
app.use('/api/sellers', sellerRoutes);

const adminRoutes = require('./modules/admin/admin.routes');
app.use('/api/admin', adminRoutes);

const userRoutes = require('./modules/users/user.routes');
app.use('/api/users', userRoutes);

const bannerRoutes = require('./modules/admin/banner.routes');
app.use('/api/banners', bannerRoutes);

const errorHandler = require('./middlewares/error.middleware');
app.use(errorHandler);

module.exports = app;