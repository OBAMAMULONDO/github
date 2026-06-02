const Joi = require('joi');

exports.register = Joi.object({
  name: Joi.string().trim().min(2).max(120).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).max(128).required(),
  phone: Joi.string().max(40).optional(),
});

exports.login = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

exports.vehicle = Joi.object({
  name: Joi.string().required(),
  make: Joi.string().required(),
  model: Joi.string().required(),
  year: Joi.number().integer().min(1980).max(new Date().getFullYear() + 1).required(),
  licensePlate: Joi.string().required(),
  vin: Joi.string().optional().allow('', null),
  category: Joi.string().required(),
  transmission: Joi.string().valid('automatic', 'manual'),
  fuelType: Joi.string().valid('petrol', 'diesel', 'electric', 'hybrid'),
  seats: Joi.number().integer().min(1).max(50),
  doors: Joi.number().integer().min(1).max(6),
  color: Joi.string().optional().allow(''),
  pricePerDay: Joi.number().min(0).required(),
  pricePerHour: Joi.number().min(0).optional(),
  deposit: Joi.number().min(0).optional(),
  description: Joi.string().allow('').optional(),
  features: Joi.array().items(Joi.string()).optional(),
  location: Joi.object({
    address: Joi.string().allow(''),
    city: Joi.string().allow(''),
    country: Joi.string().allow(''),
    lat: Joi.number(),
    lng: Joi.number(),
  }).optional(),
  status: Joi.string().valid('available', 'rented', 'maintenance', 'inactive'),
  insurance: Joi.object({
    provider: Joi.string().allow(''),
    policyNumber: Joi.string().allow(''),
    expiry: Joi.date(),
  }).optional(),
});

exports.booking = Joi.object({
  vehicle: Joi.string().required(),
  pickupDate: Joi.date().required(),
  returnDate: Joi.date().greater(Joi.ref('pickupDate')).required(),
  pickupLocation: Joi.string().allow(''),
  returnLocation: Joi.string().allow(''),
  paymentMethod: Joi.string().valid('stripe', 'cash', 'bank').default('stripe'),
  notes: Joi.string().allow(''),
});
