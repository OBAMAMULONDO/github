const Vehicle = require('../models/Vehicle');
const Booking = require('../models/Booking');

exports.list = async (req, res) => {
  const { q, category, transmission, minPrice, maxPrice, seats, status, city, page=1, limit=20 } = req.query;
  const filter = {};
  if (q) filter.$text = { $search: q };
  if (category) filter.category = category;
  if (transmission) filter.transmission = transmission;
  if (seats) filter.seats = { $gte: Number(seats) };
  if (status) filter.status = status;
  if (city) filter['location.city'] = new RegExp(city, 'i');
  if (minPrice || maxPrice) filter.pricePerDay = {
    ...(minPrice && { $gte: Number(minPrice) }),
    ...(maxPrice && { $lte: Number(maxPrice) }),
  };
  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Vehicle.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    Vehicle.countDocuments(filter),
  ]);
  res.json({ items, total, page: Number(page), pages: Math.ceil(total / limit) });
};

exports.get    = async (req, res) => {
  const v = await Vehicle.findById(req.params.id);
  if (!v) return res.status(404).json({ message: 'Vehicle not found' });
  res.json(v);
};
exports.create = async (req, res) => res.status(201).json(await Vehicle.create(req.body));
exports.update = async (req, res) => res.json(await Vehicle.findByIdAndUpdate(req.params.id, req.body, { new: true }));
exports.remove = async (req, res) => { await Vehicle.findByIdAndDelete(req.params.id); res.json({ ok: true }); };

exports.checkAvailability = async (req, res) => {
  const { id } = req.params;
  const { pickupDate, returnDate } = req.query;
  if (!pickupDate || !returnDate) return res.status(400).json({ message: 'Dates required' });
  const overlap = await Booking.findOne({
    vehicle: id,
    status: { $in: ['confirmed', 'active', 'pending'] },
    pickupDate: { $lt: new Date(returnDate) },
    returnDate: { $gt: new Date(pickupDate) },
  });
  res.json({ available: !overlap });
};
