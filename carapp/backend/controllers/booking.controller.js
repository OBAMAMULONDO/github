const Booking = require('../models/Booking');
const Vehicle = require('../models/Vehicle');
const Notification = require('../models/Notification');
const payments = require('../services/payments.service');

const dayCount = (a, b) => Math.max(1, Math.ceil((new Date(b) - new Date(a)) / (1000 * 60 * 60 * 24)));

exports.create = async (req, res, next) => {
  try {
    const { vehicle, pickupDate, returnDate, pickupLocation, returnLocation, paymentMethod, notes } = req.body;
    const v = await Vehicle.findById(vehicle);
    if (!v || v.status === 'inactive') return res.status(404).json({ message: 'Vehicle not found' });

    const overlap = await Booking.findOne({
      vehicle,
      status: { $in: ['pending', 'confirmed', 'in_progress'] },
      pickupDate: { $lt: new Date(returnDate) },
      returnDate: { $gt: new Date(pickupDate) },
    });
    if (overlap) return res.status(409).json({ message: 'Vehicle not available for these dates' });

    const days = dayCount(pickupDate, returnDate);
    const subtotal = days * v.pricePerDay;
    const tax = +(subtotal * 0.1).toFixed(2);
    const totalAmount = +(subtotal + tax).toFixed(2);

    const booking = await Booking.create({
      customer: req.user._id, vehicle, pickupDate, returnDate, pickupLocation, returnLocation,
      days, pricePerDay: v.pricePerDay, subtotal, tax, totalAmount, paymentMethod, notes,
      status: 'pending', paymentStatus: 'unpaid',
    });

    let checkoutUrl = null;
    if (paymentMethod === 'stripe') {
      try { checkoutUrl = await payments.createCheckout(booking, v); } catch (e) { console.warn('Stripe disabled:', e.message); }
    }

    await Notification.create({
      user: req.user._id,
      type: 'booking',
      title: 'Booking created',
      message: `Your booking ${booking.bookingNumber} is awaiting confirmation.`,
      link: `/bookings/${booking._id}`,
    });

    res.status(201).json({ data: booking, checkoutUrl });
  } catch (e) { next(e); }
};

exports.mine = async (req, res, next) => {
  try {
    const data = await Booking.find({ customer: req.user._id })
      .populate('vehicle', 'name make model images pricePerDay')
      .sort({ createdAt: -1 });
    res.json({ data });
  } catch (e) { next(e); }
};

exports.list = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const q = {};
    if (status) q.status = status;
    const skip = (Number(page) - 1) * Number(limit);
    const [data, total] = await Promise.all([
      Booking.find(q).populate('customer', 'name email').populate('vehicle', 'name licensePlate')
        .skip(skip).limit(Number(limit)).sort({ createdAt: -1 }),
      Booking.countDocuments(q),
    ]);
    res.json({ data, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
  } catch (e) { next(e); }
};

exports.get = async (req, res, next) => {
  try {
    const b = await Booking.findById(req.params.id).populate('customer').populate('vehicle');
    if (!b) return res.status(404).json({ message: 'Not found' });
    if (req.user.role === 'customer' && String(b.customer._id) !== String(req.user._id)) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    res.json({ data: b });
  } catch (e) { next(e); }
};

exports.updateStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const b = await Booking.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (status === 'in_progress') await Vehicle.findByIdAndUpdate(b.vehicle, { status: 'rented' });
    if (status === 'completed' || status === 'cancelled') await Vehicle.findByIdAndUpdate(b.vehicle, { status: 'available' });
    await Notification.create({
      user: b.customer, type: 'booking',
      title: `Booking ${status}`,
      message: `Your booking ${b.bookingNumber} is now ${status}.`,
      link: `/bookings/${b._id}`,
    });
    res.json({ data: b });
  } catch (e) { next(e); }
};

exports.cancel = async (req, res, next) => {
  try {
    const b = await Booking.findById(req.params.id);
    if (!b) return res.status(404).json({ message: 'Not found' });
    if (req.user.role === 'customer' && String(b.customer) !== String(req.user._id)) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    if (['in_progress', 'completed'].includes(b.status)) {
      return res.status(400).json({ message: 'Cannot cancel an active or completed rental' });
    }
    b.status = 'cancelled';
    b.cancelledAt = new Date();
    b.cancelReason = req.body.reason;
    await b.save();
    res.json({ data: b });
  } catch (e) { next(e); }
};
