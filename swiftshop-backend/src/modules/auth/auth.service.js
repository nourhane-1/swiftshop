const bcrypt = require('bcryptjs');
const User = require('../users/user.model');
const generateToken = require('../../utils/generateToken');
const { sendWelcomeEmail } = require('../notifications/email.service');

const registerUser = async ({ name, email, password, phone }) => {
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    const err = new Error('Email already registered');
    err.statusCode = 400;
    throw err;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, phone, passwordHash });

  // إرسال Welcome Email
  sendWelcomeEmail(email, name);

  const token = generateToken(user._id, user.role);
  return { user, token };
};

const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user || !user.passwordHash) {
    const err = new Error('Invalid email or password');
    err.statusCode = 401;
    throw err;
  }

  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) {
    const err = new Error('Invalid email or password');
    err.statusCode = 401;
    throw err;
  }

  if (!user.isActive) {
    const err = new Error('Your account has been restricted');
    err.statusCode = 403;
    throw err;
  }

  const token = generateToken(user._id, user.role);
  return { user, token };
};

module.exports = { registerUser, loginUser };