const Review = require('./review.model');
const Product = require('../products/product.model');
const { success, error } = require('../../utils/apiResponse');

const recalculateProductRating = async (productId) => {
  const reviews = await Review.find({ productId });
  const ratingCount = reviews.length;
  const ratingAvg = ratingCount > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / ratingCount : 0;
  await Product.findByIdAndUpdate(productId, { ratingAvg, ratingCount });
};

const createReview = async (req, res) => {
  try {
    const { productId, rating, comment } = req.body;
    const review = await Review.create({ productId, userId: req.user.id, rating, comment });
    await recalculateProductRating(productId);
    return success(res, review, 'Review added successfully', 201);
  } catch (err) {
    return error(res, err.message, 400);
  }
};

const getProductReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ productId: req.params.productId }).populate('userId', 'name');
    return success(res, reviews, 'Reviews fetched successfully');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

module.exports = { createReview, getProductReviews };