const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  bookingNumber: { type: String, unique: true, index: true },
  customer:      { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  vehicle:       { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true, index: true },
  driver:        { type: mongoose.Schema.Types.ObjectId, ref: 'Driver' },
  pickupDate:    { type: Date, required: true },
  returnDate:    { type: Date, required: true },
  pickupLocation:String,
  returnLocation:String,
  totalDays:     Number,
  pricePerDay:   Number,
  subtotal:      Number,
  taxes:         { type: Number, default: 0 },
  insurance:     { type: Number, default: 0 },
  totalAmount:   { type: Number, required: true },
  status:        { type: String, enum: ['pending','confirmed','active','completed','cancelled'], default: 'pending', index: true },
  paymentStatus: { type: String, enum: ['unpaid','paid','refunded','partial'], default: 'unpaid' },
  paymentId:     String,
  notes:         String,
  agreementUrl:  String,
  invoiceUrl:    String,
  damageReports: [{
    description: String,
    images: [String],
    reportedAt: { type: Date, default: Date.now },
    estimatedCost: Number,
  }],
  cancelledAt:   Date,
  cancellationReason: String,
}, { timestamps: true });

bookingSchema.pre('save', function(next) {
  if (!this.bookingNumber) {
    this.bookingNumber = 'BK' + Date.now().toString(36).toUpperCase() + Math.floor(Math.random()*1000);
  }
  next();
});

module.exports = mongoose.model('Booking', bookingSchema);
