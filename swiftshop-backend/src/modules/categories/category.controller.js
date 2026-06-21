const Category = require('./category.model');
const { success, error } = require('../../utils/apiResponse');

const createCategory = async (req, res) => {
  try {
    const category = await Category.create(req.body);
    return success(res, category, 'Category created successfully', 201);
  } catch (err) {
    return error(res, err.message, 400);
  }
};

const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find({ isActive: true });
    return success(res, categories, 'Categories fetched successfully');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

const updateCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!category) return error(res, 'Category not found', 404);
    return success(res, category, 'Category updated successfully');
  } catch (err) {
    return error(res, err.message, 400);
  }
};

const deleteCategory = async (req, res) => {
  try {
    // soft delete بدل المسح الفعلي
    const category = await Category.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
    if (!category) return error(res, 'Category not found', 404);
    return success(res, category, 'Category deleted successfully');
  } catch (err) {
    return error(res, err.message, 400);
  }
};

module.exports = { createCategory, getAllCategories, updateCategory, deleteCategory };