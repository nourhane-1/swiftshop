const authService = require('./auth.service');
const { success, error } = require('../../utils/apiResponse');

const register = async (req, res) => {
  try {
    const { user, token } = await authService.registerUser(req.body);
    return success(res, { user: sanitize(user), token }, 'Registered successfully', 201);
  } catch (err) {
    return error(res, err.message, err.statusCode || 500);
  }
};

const login = async (req, res) => {
  try {
    const { user, token } = await authService.loginUser(req.body);
    return success(res, { user: sanitize(user), token }, 'Logged in successfully');
  } catch (err) {
    return error(res, err.message, err.statusCode || 500);
  }
};

const sanitize = (user) => {
  const { passwordHash, ...rest } = user.toObject();
  return rest;
};

module.exports = { register, login };