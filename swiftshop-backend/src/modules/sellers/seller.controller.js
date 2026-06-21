const Seller = require('./seller.model');
const User = require('../users/user.model');
const Product = require('../products/product.model');
const Order = require('../orders/order.model');
const { success, error } = require('../../utils/apiResponse');

const registerAsSeller = async (req, res) => {
  try {
    const { storeName, storeDescription } = req.body;

    const existing = await Seller.findOne({ userId: req.user.id });
    if (existing) return error(res, 'You are already registered as a seller', 400);

    const seller = await Seller.create({ userId: req.user.id, storeName, storeDescription });
    return success(res, seller, 'Seller registration submitted, pending approval', 201);
  } catch (err) {
    return error(res, err.message, 400);
  }
};

const getMyProducts = async (req, res) => {
  try {
    const products = await Product.find({ sellerId: req.user.id });
    return success(res, products, 'Your products fetched successfully');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ 'items.sellerId': req.user.id }).sort({ createdAt: -1 });
    return success(res, orders, 'Your orders fetched successfully');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

module.exports = { registerAsSeller, getMyProducts, getMyOrders };