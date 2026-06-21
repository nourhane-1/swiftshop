const Cart = require('./cart.model');
const Product = require('../products/product.model');
const { success, error } = require('../../utils/apiResponse');

const getCartIdentifier = (req) => {
  if (req.user) return { userId: req.user.id };
  const sessionId = req.headers['x-session-id'];
  return { sessionId };
};

const getCart = async (req, res) => {
  try {
    const identifier = getCartIdentifier(req);
    let cart = await Cart.findOne(identifier).populate('items.productId', 'name price images stock');
    if (!cart) cart = { items: [] };
    return success(res, cart, 'Cart fetched successfully');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const addItem = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const identifier = getCartIdentifier(req);

    const product = await Product.findById(productId);
    if (!product) return error(res, 'Product not found', 404);

    let cart = await Cart.findOne(identifier);
    if (!cart) cart = new Cart({ ...identifier, items: [] });

    const existingItem = cart.items.find((item) => item.productId.toString() === productId);
    if (existingItem) {
      existingItem.quantity += quantity || 1;
    } else {
      cart.items.push({ productId, quantity: quantity || 1, priceAtAdd: product.price });
    }

    await cart.save();
    await cart.populate('items.productId', 'name price images stock');
    return success(res, cart, 'Item added to cart', 201);
  } catch (err) {
    return error(res, err.message, 400);
  }
};

const updateItemQuantity = async (req, res) => {
  try {
    const { quantity } = req.body;
    const identifier = getCartIdentifier(req);

    const cart = await Cart.findOne(identifier);
    if (!cart) return error(res, 'Cart not found', 404);

    const item = cart.items.id(req.params.itemId);
    if (!item) return error(res, 'Item not found in cart', 404);

    item.quantity = quantity;
    await cart.save();
    await cart.populate('items.productId', 'name price images stock');
    return success(res, cart, 'Item quantity updated');
  } catch (err) {
    return error(res, err.message, 400);
  }
};

const removeItem = async (req, res) => {
  try {
    const identifier = getCartIdentifier(req);
    const cart = await Cart.findOne(identifier);
    if (!cart) return error(res, 'Cart not found', 404);

    cart.items = cart.items.filter((item) => item._id.toString() !== req.params.itemId);
    await cart.save();
    await cart.populate('items.productId', 'name price images stock');
    return success(res, cart, 'Item removed from cart');
  } catch (err) {
    return error(res, err.message, 400);
  }
};

module.exports = { getCart, addItem, updateItemQuantity, removeItem };