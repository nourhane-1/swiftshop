const { error } = require('../utils/apiResponse');

const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  return error(res, err.message || 'Server error', err.statusCode || 500);
};

module.exports = errorHandler;