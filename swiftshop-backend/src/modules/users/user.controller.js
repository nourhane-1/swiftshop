const User = require('./user.model');
const bcrypt = require('bcryptjs');
const { success, error } = require('../../utils/apiResponse');

const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-passwordHash');
    if (!user) return error(res, 'User not found', 404);
    return success(res, user, 'Profile fetched');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const updateProfile = async (req, res) => {
  try {
    const { name, phone } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, phone },
      { new: true }
    ).select('-passwordHash');
    return success(res, user, 'Profile updated');
  } catch (err) {
    return error(res, err.message, 400);
  }
};

const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user.id);

    const isMatch = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!isMatch) return error(res, 'Current password is incorrect', 400);

    user.passwordHash = await bcrypt.hash(newPassword, 10);
    await user.save();
    return success(res, null, 'Password changed successfully');
  } catch (err) {
    return error(res, err.message, 400);
  }
};

const addAddress = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (req.body.isDefault) {
      user.addresses.forEach(a => a.isDefault = false);
    }
    user.addresses.push(req.body);
    await user.save();
    return success(res, user.addresses, 'Address added');
  } catch (err) {
    return error(res, err.message, 400);
  }
};

const deleteAddress = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    user.addresses = user.addresses.filter(
      a => a._id.toString() !== req.params.addressId
    );
    await user.save();
    return success(res, user.addresses, 'Address deleted');
  } catch (err) {
    return error(res, err.message, 400);
  }
};

const toggleWishlist = async (req, res) => {
  try {
    const { productId } = req.body;
    const user = await User.findById(req.user.id);
    const index = user.wishlist.indexOf(productId);
    if (index > -1) {
      user.wishlist.splice(index, 1);
    } else {
      user.wishlist.push(productId);
    }
    await user.save();
    return success(res, user.wishlist, 'Wishlist updated');
  } catch (err) {
    return error(res, err.message, 400);
  }
};

const getWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('wishlist');
    return success(res, user.wishlist, 'Wishlist fetched');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

module.exports = {
  getProfile, updateProfile, changePassword,
  addAddress, deleteAddress,
  toggleWishlist, getWishlist
};