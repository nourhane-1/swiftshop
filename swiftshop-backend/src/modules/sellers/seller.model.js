const mongoose = require('mongoose');

const sellerSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  storeName: { type: String, required: true },
  storeDescription: { type: String },
  logo: { type: String },
  status: { type: String, enum: ['pending', 'approved', 'restricted'], default: 'pending' },
  payoutInfo: {
    bankName: String,
    accountNumber: String,
  },
}, { timestamps: true });

module.exports = mongoose.model('Seller', sellerSchema);