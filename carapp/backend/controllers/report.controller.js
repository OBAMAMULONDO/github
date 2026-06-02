const Booking = require('../models/Booking');
const Vehicle = require('../models/Vehicle');
const { Parser } = require('json2csv');
const pdfService = require('../services/pdf.service');

exports.bookingsCsv = async (_req, res, next) => {
  try {
    const data = await Booking.find().populate('customer', 'name email').populate('vehicle', 'name licensePlate').lean();
    const rows = data.map((b) => ({
      bookingNumber: b.bookingNumber,
      customer: b.customer?.name, email: b.customer?.email,
      vehicle: b.vehicle?.name, plate: b.vehicle?.licensePlate,
      pickupDate: b.pickupDate, returnDate: b.returnDate,
      days: b.days, totalAmount: b.totalAmount, status: b.status, paymentStatus: b.paymentStatus,
    }));
    const csv = new Parser().parse(rows);
    res.header('Content-Type', 'text/csv');
    res.attachment('bookings.csv').send(csv);
  } catch (e) { next(e); }
};

exports.vehiclesCsv = async (_req, res, next) => {
  try {
    const data = await Vehicle.find().populate('category', 'name').lean();
    const rows = data.map((v) => ({
      name: v.name, make: v.make, model: v.model, year: v.year, plate: v.licensePlate,
      category: v.category?.name, pricePerDay: v.pricePerDay, status: v.status, city: v.location?.city,
    }));
    const csv = new Parser().parse(rows);
    res.header('Content-Type', 'text/csv');
    res.attachment('vehicles.csv').send(csv);
  } catch (e) { next(e); }
};

exports.invoicePdf = async (req, res, next) => {
  try {
    const b = await Booking.findById(req.params.id).populate('customer').populate('vehicle');
    if (!b) return res.status(404).json({ message: 'Not found' });
    if (req.user.role === 'customer' && String(b.customer._id) !== String(req.user._id)) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    res.header('Content-Type', 'application/pdf');
    res.attachment(`invoice-${b.bookingNumber}.pdf`);
    pdfService.streamInvoice(res, b);
  } catch (e) { next(e); }
};
