const express = require('express');
const router = express.Router();
const { createPaymentIntent, confirmPayment, charge } = require('./payment.controller');
const protect = require('../../middlewares/auth.middleware');

router.post('/create-intent', protect, createPaymentIntent);
router.post('/confirm', protect, confirmPayment);
router.post('/charge', protect, charge);

module.exports = router;