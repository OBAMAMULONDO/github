const Booking = require('../models/Booking');
const Vehicle = require('../models/Vehicle');
const { generateInvoicePDF, generateAgreementPDF } = require('../services/pdf.service');
const { sendBookingEmail } = require('../services/mail.service');

const days = (a, b) => Math.max(1, Math.ceil((new Date(b) - new Date(a)) / 86400000));

exports.create = async (req, res) => {
  const { vehicleId, pickupDate, returnDate, pickupLocation, returnLocation, insurance=0, driverId } = req.body;
  const vehicle = await Vehicle.findById(vehicleId);
  if (!vehicle) return res.status(404).json({ message: 'Vehicle not found' });

  const overlap = await Booking.findOne({
    vehicle: vehicleId,
    status: { $in: ['confirmed','active','pending'] },
    pickupDate: { $lt: new Date(returnDate) },
    returnDate: { $gt: new Date(pickupDate) },
  });
  if (overlap) return res.status(409).json({ message: 'Vehicle not available for these dates' });

  const totalDays = days(pickupDate, returnDate);
  const subtotal  = totalDays * vehicle.pricePerDay;
  const taxes     = +(subtotal * 0.1).toFixed(2);
  const totalAmount = subtotal + taxes + Number(insurance || 0);

  const booking = await Booking.create({
    customer: req.user._id, vehicle: vehicleId, driver: driverId,
    pickupDate, returnDate, pickupLocation, returnLocation,
    totalDays, pricePerDay: vehicle.pricePerDay, subtotal, taxes, insurance, totalAmount,
  });

  sendBookingEmail(req.user, booking, vehicle).catch(console.error);
  res.status(201).json(booking);
};

exports.myBookings = async (req, res) => {
  const items = await Booking.find({ customer: req.user._id }).populate('vehicle').sort({ createdAt: -1 });
  res.json(items);
};

exports.list = async (req, res) => {
  const { status } = req.query;
  const filter = status ? { status } : {};
  const items = await Booking.find(filter).populate('vehicle customer').sort({ createdAt: -1 });
  res.json(items);
};

exports.get = async (req, res) => {
  const b = await Booking.findById(req.params.id).populate('vehicle customer driver');
  if (!b) return res.status(404).json({ message: 'Not found' });
  res.json(b);
};

exports.updateStatus = async (req, res) => {
  const { status } = req.body;
  const b = await Booking.findByIdAndUpdate(req.params.id, { status }, { new: true }).populate('vehicle');
  if (status === 'active' && b.vehicle) await Vehicle.findByIdAndUpdate(b.vehicle._id, { status: 'rented' });
  if (status === 'completed' && b.vehicle) {
    await Vehicle.findByIdAndUpdate(b.vehicle._id, { status: 'available', $inc: { totalRentals: 1 } });
  }
  res.json(b);
};

exports.cancel = async (req, res) => {
  const b = await Booking.findOneAndUpdate(
    { _id: req.params.id, customer: req.user._id, status: { $in: ['pending','confirmed'] } },
    { status: 'cancelled', cancelledAt: new Date(), cancellationReason: req.body.reason },
    { new: true }
  );
  if (!b) return res.status(400).json({ message: 'Cannot cancel this booking' });
  res.json(b);
};

exports.invoice = async (req, res) => {
  const b = await Booking.findById(req.params.id).populate('vehicle customer');
  if (!b) return res.status(404).json({ message: 'Not found' });
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="invoice-${b.bookingNumber}.pdf"`);
  generateInvoicePDF(b).pipe(res);
};

exports.agreement = async (req, res) => {
  const b = await Booking.findById(req.params.id).populate('vehicle customer');
  if (!b) return res.status(404).json({ message: 'Not found' });
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="agreement-${b.bookingNumber}.pdf"`);
  generateAgreementPDF(b).pipe(res);
};

exports.addDamageReport = async (req, res) => {
  const { description, images, estimatedCost } = req.body;
  const b = await Booking.findByIdAndUpdate(req.params.id,
    { $push: { damageReports: { description, images, estimatedCost } } },
    { new: true });
  res.json(b);
};
