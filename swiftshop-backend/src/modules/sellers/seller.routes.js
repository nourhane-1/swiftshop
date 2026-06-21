const express = require('express');
const router = express.Router();
const { registerAsSeller, getMyProducts, getMyOrders } = require('./seller.controller');
const protect = require('../../middlewares/auth.middleware');

router.post('/register', protect, registerAsSeller);
router.get('/my-products', protect, getMyProducts);
router.get('/my-orders', protect, getMyOrders);

module.exports = router;