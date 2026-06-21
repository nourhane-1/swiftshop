const express = require('express');
const router = express.Router();
const { checkout, getMyOrders, getOrderById, updateOrderStatus } = require('./order.controller');
const protect = require('../../middlewares/auth.middleware');
const authorize = require('../../middlewares/role.middleware');

const optionalAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return protect(req, res, next);
  }
  next();
};

router.post('/checkout', optionalAuth, checkout);
router.get('/my-orders', protect, getMyOrders);
router.get('/:id', protect, getOrderById);
router.patch('/:id/status', protect, authorize('seller', 'admin'), updateOrderStatus);

module.exports = router;