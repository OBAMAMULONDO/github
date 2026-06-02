const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    make: { type: String, required: true },
    model: { type: String, required: true },
    year: { type: Number, required: true },
    licensePlate: { type: String, required: true, unique: true, uppercase: true },
    vin: { type: String, unique: true, sparse: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true, index: true },
    transmission: { type: String, enum: ['automatic', 'manual'], default: 'automatic' },
    fuelType: { type: String, enum: ['petrol', 'diesel', 'electric', 'hybrid'], default: 'petrol' },
    seats: { type: Number, default: 5 },
    doors: { type: Number, default: 4 },
    color: String,
    mileage: { type: Number, default: 0 },
    pricePerDay: { type: Number, required: true, index: true },
    pricePerHour: Number,
    deposit: { type: Number, default: 0 },
    images: [String],
    features: [String],
    description: String,
    location: {
      address: String,
      city: { type: String, index: true },
      country: String,
      lat: Number,
      lng: Number,
    },
    status: {
      type: String,
      enum: ['available', 'rented', 'maintenance', 'inactive'],
      default: 'available',
      index: true,
    },
    insurance: {
      provider: String,
      policyNumber: String,
      expiry: Date,
    },
    nextServiceDate: Date,
    odometer: { type: Number, default: 0 },
  },
  { timestamps: true }
);

vehicleSchema.index({ make: 'text', model: 'text', name: 'text', 'location.city': 'text' });

module.exports = mongoose.model('Vehicle', vehicleSchema);
