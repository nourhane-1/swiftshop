const express = require('express');
const router = express.Router();
const {
  getProfile, updateProfile, changePassword,
  addAddress, deleteAddress,
  toggleWishlist, getWishlist
} = require('./user.controller');
const protect = require('../../middlewares/auth.middleware');

router.get('/profile', protect, getProfile);
router.patch('/profile', protect, updateProfile);
router.patch('/change-password', protect, changePassword);
router.post('/addresses', protect, addAddress);
router.delete('/addresses/:addressId', protect, deleteAddress);
router.get('/wishlist', protect, getWishlist);
router.post('/wishlist/toggle', protect, toggleWishlist);

module.exports = router;