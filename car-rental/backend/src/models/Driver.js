const mongoose = require('mongoose');
module.exports = mongoose.model('Driver', new mongoose.Schema({
  name: { type: String, required: true },
  phone: String,
  email: String,
  licenseNumber: { type: String, required: true, unique: true },
  licenseExpiry: Date,
  experienceYears: Number,
  pricePerDay: Number,
  rating: { type: Number, default: 0 },
  isAvailable: { type: Boolean, default: true },
  avatar: String,
}, { timestamps: true }));
