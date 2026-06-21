const Order = require('./order.model');
const Cart = require('../cart/cart.model');
const Coupon = require('../coupons/coupon.model');
const { success, error } = require('../../utils/apiResponse');

const generateOrderNumber = () => {
  return 'ORD-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
};

const checkout = async (req, res) => {
  try {
    const { shippingAddress, paymentMethod, couponCode } = req.body;
    const identifier = req.user ? { userId: req.user.id } : { sessionId: req.headers['x-session-id'] };

    const cart = await Cart.findOne(identifier).populate('items.productId');
    if (!cart || cart.items.length === 0) {
      return error(res, 'Cart is empty', 400);
    }

    const items = cart.items.map((item) => ({
      productId: item.productId._id,
      sellerId: item.productId.sellerId,
      name: item.productId.name,
      price: item.priceAtAdd,
      quantity: item.quantity,
    }));

    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shippingFee = 30;
    let discount = 0;

    // تطبيق الكوبون لو موجود
    if (couponCode) {
      const coupon = await Coupon.findOne({ code: couponCode.toUpperCase(), isActive: true });
      if (coupon && coupon.expiryDate > new Date() && subtotal >= coupon.minOrderAmount) {
        discount = coupon.type === 'percentage'
          ? (subtotal * coupon.value) / 100
          : coupon.value;
        coupon.usedCount += 1;
        await coupon.save();
      }
    }

    const total = subtotal + shippingFee - discount;

    const order = await Order.create({
      orderNumber: generateOrderNumber(),
      userId: req.user ? req.user.id : null,
      items,
      shippingAddress,
      paymentMethod,
      subtotal,
      shippingFee,
      discount,
      total,
      couponCode: couponCode || null,
      paymentStatus: paymentMethod === 'cod' ? 'pending' : 'paid',
    });

    cart.items = [];
    await cart.save();

    return success(res, order, 'Order placed successfully', 201);
  } catch (err) {
    return error(res, err.message, 400);
  }
};

const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
    return success(res, orders, 'Orders fetched successfully');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return error(res, 'Order not found', 404);
    return success(res, order, 'Order fetched successfully');
  } catch (err) {
    return error(res, err.message, 400);
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { orderStatus } = req.body;
    const order = await Order.findByIdAndUpdate(req.params.id, { orderStatus }, { new: true });
    if (!order) return error(res, 'Order not found', 404);
    return success(res, order, 'Order status updated');
  } catch (err) {
    return error(res, err.message, 400);
  }
};

module.exports = { checkout, getMyOrders, getOrderById, updateOrderStatus };