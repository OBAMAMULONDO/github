const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, index: true },
    passwordHash: { type: String, required: true },
    phone: String,
    role: { type: String, enum: ['admin', 'manager', 'customer'], default: 'customer', index: true },
    status: { type: String, enum: ['active', 'inactive', 'suspended'], default: 'active' },
    avatar: String,
    address: String,
    licenseNumber: String,
    licenseExpiry: Date,
    documents: [{ name: String, url: String, type: String, uploadedAt: Date }],
    resetToken: String,
    resetTokenExpires: Date,
    lastLoginAt: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
