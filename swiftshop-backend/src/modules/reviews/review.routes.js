const express = require('express');
const router = express.Router();
const { createReview, getProductReviews } = require('./review.controller');
const protect = require('../../middlewares/auth.middleware');

router.post('/', protect, createReview);
router.get('/product/:productId', getProductReviews);

module.exports = router;