const Vehicle = require('../models/Vehicle');
const Booking = require('../models/Booking');

exports.list = async (req, res, next) => {
  try {
    const {
      search, category, transmission, fuelType, seats,
      minPrice, maxPrice, city, pickupDate, returnDate,
      page = 1, limit = 12,
    } = req.query;

    const q = { status: { $ne: 'inactive' } };
    if (search) q.$text = { $search: search };
    if (category) q.category = category;
    if (transmission) q.transmission = transmission;
    if (fuelType) q.fuelType = fuelType;
    if (seats) q.seats = { $gte: Number(seats) };
    if (city) q['location.city'] = new RegExp(city, 'i');
    if (minPrice || maxPrice) {
      q.pricePerDay = {};
      if (minPrice) q.pricePerDay.$gte = Number(minPrice);
      if (maxPrice) q.pricePerDay.$lte = Number(maxPrice);
    }

    let unavailableIds = [];
    if (pickupDate && returnDate) {
      const overlapping = await Booking.find({
        status: { $in: ['pending', 'confirmed', 'in_progress'] },
        pickupDate: { $lt: new Date(returnDate) },
        returnDate: { $gt: new Date(pickupDate) },
      }).distinct('vehicle');
      unavailableIds = overlapping;
      q._id = { $nin: unavailableIds };
    }

    const skip = (Number(page) - 1) * Number(limit);
    const [data, total] = await Promise.all([
      Vehicle.find(q).populate('category', 'name slug').skip(skip).limit(Number(limit)).sort({ createdAt: -1 }),
      Vehicle.countDocuments(q),
    ]);

    res.json({ data, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
  } catch (e) { next(e); }
};

exports.get = async (req, res, next) => {
  try {
    const v = await Vehicle.findById(req.params.id).populate('category');
    if (!v) return res.status(404).json({ message: 'Not found' });
    res.json({ data: v });
  } catch (e) { next(e); }
};

exports.create = async (req, res, next) => {
  try {
    const images = (req.files || []).map((f) => `/uploads/${f.filename}`);
    const v = await Vehicle.create({ ...req.body, images });
    res.status(201).json({ data: v });
  } catch (e) { next(e); }
};

exports.update = async (req, res, next) => {
  try {
    const update = { ...req.body };
    if (req.files?.length) update.$push = { images: { $each: req.files.map((f) => `/uploads/${f.filename}`) } };
    const v = await Vehicle.findByIdAndUpdate(req.params.id, update, { new: true });
    res.json({ data: v });
  } catch (e) { next(e); }
};

exports.remove = async (req, res, next) => {
  try {
    await Vehicle.findByIdAndUpdate(req.params.id, { status: 'inactive' });
    res.json({ message: 'Removed' });
  } catch (e) { next(e); }
};

exports.availability = async (req, res, next) => {
  try {
    const { pickupDate, returnDate } = req.query;
    if (!pickupDate || !returnDate) return res.status(400).json({ message: 'pickupDate & returnDate required' });
    const overlap = await Booking.findOne({
      vehicle: req.params.id,
      status: { $in: ['pending', 'confirmed', 'in_progress'] },
      pickupDate: { $lt: new Date(returnDate) },
      returnDate: { $gt: new Date(pickupDate) },
    });
    res.json({ available: !overlap });
  } catch (e) { next(e); }
};
