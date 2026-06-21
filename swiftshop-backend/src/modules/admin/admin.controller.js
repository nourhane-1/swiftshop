const User = require('../users/user.model');
const Seller = require('../sellers/seller.model');
const Order = require('../orders/order.model');
const { success, error } = require('../../utils/apiResponse');

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-passwordHash');
    return success(res, users, 'Users fetched successfully');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const restrictUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
    if (!user) return error(res, 'User not found', 404);
    return success(res, user, 'User restricted successfully');
  } catch (err) {
    return error(res, err.message, 400);
  }
};

const approveSeller = async (req, res) => {
  try {
    const seller = await Seller.findByIdAndUpdate(req.params.id, { status: 'approved' }, { new: true });
    if (!seller) return error(res, 'Seller not found', 404);

    await User.findByIdAndUpdate(seller.userId, { role: 'seller' });
    return success(res, seller, 'Seller approved successfully');
  } catch (err) {
    return error(res, err.message, 400);
  }
};

const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    return success(res, orders, 'All orders fetched successfully');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

module.exports = { getAllUsers, restrictUser, approveSeller, getAllOrders };