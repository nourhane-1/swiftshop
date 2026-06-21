const Stripe = require('stripe');
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const Payment = require('./payment.model');
const Order = require('../orders/order.model');
const { success, error } = require('../../utils/apiResponse');

// إنشاء Payment Intent لـ Stripe
const createPaymentIntent = async (req, res) => {
  try {
    const { orderId } = req.body;
    const order = await Order.findById(orderId);
    if (!order) return error(res, 'Order not found', 404);

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(order.total * 100), // Stripe بيشتغل بـ cents
      currency: 'egp',
      metadata: { orderId: order._id.toString(), orderNumber: order.orderNumber }
    });

    return success(res, {
      clientSecret: paymentIntent.client_secret,
      orderId: order._id
    }, 'Payment intent created');
  } catch (err) {
    return error(res, err.message, 400);
  }
};

// تأكيد الدفع بعد نجاح Stripe
const confirmPayment = async (req, res) => {
  try {
    const { orderId, paymentIntentId } = req.body;

    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
    if (paymentIntent.status !== 'succeeded') {
      return error(res, 'Payment not completed', 400);
    }

    const order = await Order.findByIdAndUpdate(
      orderId,
      { paymentStatus: 'paid' },
      { new: true }
    );

    await Payment.create({
      orderId,
      provider: 'stripe',
      transactionId: paymentIntentId,
      amount: order.total,
      status: 'completed'
    });

    return success(res, order, 'Payment confirmed');
  } catch (err) {
    return error(res, err.message, 400);
  }
};

// Mock للـ COD/PayPal/Wallet
const charge = async (req, res) => {
  try {
    const { orderId, provider } = req.body;
    const order = await Order.findById(orderId);
    if (!order) return error(res, 'Order not found', 404);

    const payment = await Payment.create({
      orderId,
      provider,
      amount: order.total,
      status: provider === 'cod' ? 'pending' : 'completed',
      transactionId: 'MOCK-' + Date.now(),
    });

    await Order.findByIdAndUpdate(orderId, {
      paymentStatus: payment.status === 'completed' ? 'paid' : 'pending'
    });

    return success(res, payment, 'Payment processed');
  } catch (err) {
    return error(res, err.message, 400);
  }
};

module.exports = { createPaymentIntent, confirmPayment, charge };