const Banner = require('./banner.model');
const { success, error } = require('../../utils/apiResponse');

const getBanners = async (req, res) => {
  try {
    const banners = await Banner.find({ isActive: true }).sort({ order: 1 });
    return success(res, banners, 'Banners fetched');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const getAllBanners = async (req, res) => {
  try {
    const banners = await Banner.find().sort({ order: 1 });
    return success(res, banners, 'All banners fetched');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const createBanner = async (req, res) => {
  try {
    const banner = await Banner.create(req.body);
    return success(res, banner, 'Banner created', 201);
  } catch (err) {
    return error(res, err.message, 400);
  }
};

const updateBanner = async (req, res) => {
  try {
    const banner = await Banner.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!banner) return error(res, 'Banner not found', 404);
    return success(res, banner, 'Banner updated');
  } catch (err) {
    return error(res, err.message, 400);
  }
};

const deleteBanner = async (req, res) => {
  try {
    await Banner.findByIdAndDelete(req.params.id);
    return success(res, null, 'Banner deleted');
  } catch (err) {
    return error(res, err.message, 400);
  }
};

module.exports = { getBanners, getAllBanners, createBanner, updateBanner, deleteBanner };