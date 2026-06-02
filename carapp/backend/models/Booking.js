const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    bookingNumber: { type: String, unique: true, index: true },
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    vehicle: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true, index: true },
    driver: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // optional chauffeur
    pickupDate: { type: Date, required: true, index: true },
    returnDate: { type: Date, required: true, index: true },
    pickupLocation: String,
    returnLocation: String,
    days: Number,
    pricePerDay: Number,
    subtotal: Number,
    extras: { type: Number, default: 0 },
    tax: { type: Number, default: 0 },
    totalAmount: { type: Number, required: true },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'in_progress', 'completed', 'cancelled'],
      default: 'pending',
      index: true,
    },
    paymentStatus: {
      type: String,
      enum: ['unpaid', 'paid', 'refunded', 'failed'],
      default: 'unpaid',
    },
    paymentMethod: { type: String, enum: ['stripe', 'cash', 'bank'], default: 'stripe' },
    paymentRef: String,
    notes: String,
    cancelledAt: Date,
    cancelReason: String,
  },
  { timestamps: true }
);

bookingSchema.pre('save', function (next) {
  if (!this.bookingNumber) {
    this.bookingNumber = 'BK-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 5).toUpperCase();
  }
  next();
});

module.exports = mongoose.model('Booking', bookingSchema);
