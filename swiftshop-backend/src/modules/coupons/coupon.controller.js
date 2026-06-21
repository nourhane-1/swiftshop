const Coupon = require('./coupon.model');
const { success, error } = require('../../utils/apiResponse');

const createCoupon = async (req, res) => {
  try {
    const coupon = await Coupon.create(req.body);
    return success(res, coupon, 'Coupon created successfully', 201);
  } catch (err) {
    return error(res, err.message, 400);
  }
};

const validateCoupon = async (req, res) => {
  try {
    const { code, orderAmount } = req.body;
    const coupon = await Coupon.findOne({ code: code.toUpperCase(), isActive: true });

    if (!coupon) return error(res, 'Invalid coupon code', 404);
    if (coupon.expiryDate < new Date()) return error(res, 'Coupon has expired', 400);
    if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
      return error(res, 'Coupon usage limit reached', 400);
    }
    if (orderAmount < coupon.minOrderAmount) {
      return error(res, `Minimum order amount is ${coupon.minOrderAmount}`, 400);
    }

    const discount = coupon.type === 'percentage'
      ? (orderAmount * coupon.value) / 100
      : coupon.value;

    return success(res, { discount, coupon }, 'Coupon is valid');
  } catch (err) {
    return error(res, err.message, 400);
  }
};

const getAllCoupons = async (req, res) => {
  try {
    const coupons = await Coupon.find();
    return success(res, coupons, 'Coupons fetched successfully');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

module.exports = { createCoupon, validateCoupon, getAllCoupons };