const Booking = require('../models/Booking');
const Vehicle = require('../models/Vehicle');
const User = require('../models/User');

exports.dashboard = async (_req, res) => {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  const [activeRentals, availableVehicles, totalVehicles, monthlyBookings, revenueAgg, customers] = await Promise.all([
    Booking.countDocuments({ status: 'active' }),
    Vehicle.countDocuments({ status: 'available' }),
    Vehicle.countDocuments(),
    Booking.countDocuments({ createdAt: { $gte: startOfMonth } }),
    Booking.aggregate([
      { $match: { paymentStatus: 'paid' } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } },
    ]),
    User.countDocuments({ role: 'customer' }),
  ]);

  const revenue = revenueAgg[0]?.total || 0;
  const utilization = totalVehicles ? Math.round((activeRentals / totalVehicles) * 100) : 0;

  // monthly bookings chart (last 6 months)
  const months = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const next = new Date(now.getFullYear(), now.getMonth() - i + 1, 1);
    const count = await Booking.countDocuments({ createdAt: { $gte: d, $lt: next } });
    months.push({ month: d.toLocaleString('en', { month: 'short' }), bookings: count });
  }

  res.json({ activeRentals, availableVehicles, totalVehicles, monthlyBookings, revenue, utilization, customers, monthsChart: months });
};

exports.exportCsv = async (_req, res) => {
  const bookings = await Booking.find().populate('vehicle customer');
  const rows = [['Booking#','Customer','Vehicle','Pickup','Return','Total','Status']];
  bookings.forEach(b => rows.push([
    b.bookingNumber, b.customer?.name, `${b.vehicle?.make} ${b.vehicle?.model}`,
    b.pickupDate.toISOString().slice(0,10), b.returnDate.toISOString().slice(0,10),
    b.totalAmount, b.status,
  ]));
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="bookings.csv"');
  res.send(rows.map(r => r.join(',')).join('\n'));
};
