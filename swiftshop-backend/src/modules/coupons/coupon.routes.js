const express = require('express');
const router = express.Router();
const { createCoupon, validateCoupon, getAllCoupons } = require('./coupon.controller');
const protect = require('../../middlewares/auth.middleware');
const authorize = require('../../middlewares/role.middleware');

router.post('/', protect, authorize('admin'), createCoupon);
router.get('/', protect, authorize('admin'), getAllCoupons);
router.post('/validate', validateCoupon);

module.exports = router;