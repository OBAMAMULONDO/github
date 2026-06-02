const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
  make:        { type: String, required: true },
  model:       { type: String, required: true },
  year:        { type: Number, required: true },
  category:    { type: String, enum: ['economy','compact','sedan','suv','luxury','van','sports'], required: true },
  licensePlate:{ type: String, required: true, unique: true },
  vin:         String,
  color:       String,
  transmission:{ type: String, enum: ['automatic','manual'], default: 'automatic' },
  fuelType:    { type: String, enum: ['petrol','diesel','electric','hybrid'], default: 'petrol' },
  seats:       { type: Number, default: 5 },
  doors:       { type: Number, default: 4 },
  mileage:     { type: Number, default: 0 },
  pricePerDay: { type: Number, required: true },
  pricePerHour:Number,
  images:      [String],
  features:    [String],
  description: String,
  location:    {
    address: String,
    city:    String,
    coordinates: { lat: Number, lng: Number },
  },
  status:      { type: String, enum: ['available','rented','maintenance','retired'], default: 'available', index: true },
  insurance:   {
    provider: String,
    policyNumber: String,
    expiryDate: Date,
  },
  lastServiceDate: Date,
  nextServiceDate: Date,
  totalRentals:    { type: Number, default: 0 },
  rating:          { type: Number, default: 0 },
}, { timestamps: true });

vehicleSchema.index({ make: 'text', model: 'text', description: 'text' });
module.exports = mongoose.model('Vehicle', vehicleSchema);
