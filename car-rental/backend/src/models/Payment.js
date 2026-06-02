const mongoose = require('mongoose');
module.exports = mongoose.model('Payment', new mongoose.Schema({
  booking:    { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', required: true, index: true },
  customer:   { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  amount:     { type: Number, required: true },
  currency:   { type: String, default: 'USD' },
  method:     { type: String, enum: ['stripe','cash','bank_transfer'], default: 'stripe' },
  status:     { type: String, enum: ['pending','succeeded','failed','refunded'], default: 'pending' },
  transactionId: String,
  receiptUrl: String,
}, { timestamps: true }));
