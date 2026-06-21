const express = require('express');
const router = express.Router();
const { getCart, addItem, updateItemQuantity, removeItem } = require('./cart.controller');
const protect = require('../../middlewares/auth.middleware');

// ميدلوير اختياري: لو فيه توكن ياخده، لو مفيش يكمل عادي (guest)
const optionalAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return protect(req, res, next);
  }
  next();
};

router.get('/', optionalAuth, getCart);
router.post('/items', optionalAuth, addItem);
router.patch('/items/:itemId', optionalAuth, updateItemQuantity);
router.delete('/items/:itemId', optionalAuth, removeItem);

module.exports = router;