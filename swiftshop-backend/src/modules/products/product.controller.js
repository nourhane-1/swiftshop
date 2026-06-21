const Product = require('./product.model');
const productService = require('./product.service');
const { success, error } = require('../../utils/apiResponse');

const createProduct = async (req, res) => {
  try {
    const product = await Product.create({ ...req.body, sellerId: req.user.id });
    return success(res, product, 'Product created successfully', 201);
  } catch (err) {
    return error(res, err.message, 400);
  }
};

const getAllProducts = async (req, res) => {
  try {
    const result = await productService.getProducts(req.query);
    return success(res, result, 'Products fetched successfully');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('category', 'name slug');
    if (!product) return error(res, 'Product not found', 404);
    return success(res, product, 'Product fetched successfully');
  } catch (err) {
    return error(res, err.message, 400);
  }
};

const updateProduct = async (req, res) => {
  try {
    const product = await Product.findOneAndUpdate(
      { _id: req.params.id, sellerId: req.user.id },
      req.body,
      { new: true }
    );
    if (!product) return error(res, 'Product not found or not yours', 404);
    return success(res, product, 'Product updated successfully');
  } catch (err) {
    return error(res, err.message, 400);
  }
};

const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findOneAndUpdate(
      { _id: req.params.id, sellerId: req.user.id },
      { isActive: false },
      { new: true }
    );
    if (!product) return error(res, 'Product not found or not yours', 404);
    return success(res, product, 'Product deleted successfully');
  } catch (err) {
    return error(res, err.message, 400);
  }
};

module.exports = { createProduct, getAllProducts, getProductById, updateProduct, deleteProduct };