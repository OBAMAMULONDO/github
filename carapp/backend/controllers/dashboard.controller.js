const Booking = require('../models/Booking');
const Vehicle = require('../models/Vehicle');
const User = require('../models/User');

exports.stats = async (_req, res, next) => {
  try {
    const [active, available, totalVehicles, totalCustomers, revenueAgg, monthly] = await Promise.all([
      Booking.countDocuments({ status: 'in_progress' }),
      Vehicle.countDocuments({ status: 'available' }),
      Vehicle.countDocuments({ status: { $ne: 'inactive' } }),
      User.countDocuments({ role: 'customer' }),
      Booking.aggregate([
        { $match: { paymentStatus: 'paid' } },
        { $group: { _id: null, total: { $sum: '$totalAmount' } } },
      ]),
      Booking.aggregate([
        { $match: { createdAt: { $gte: new Date(Date.now() - 1000 * 60 * 60 * 24 * 180) } } },
        { $group: {
            _id: { y: { $year: '$createdAt' }, m: { $month: '$createdAt' } },
            count: { $sum: 1 },
            revenue: { $sum: { $cond: [{ $eq: ['$paymentStatus', 'paid'] }, '$totalAmount', 0] } },
        } },
        { $sort: { '_id.y': 1, '_id.m': 1 } },
      ]),
    ]);

    const utilization = totalVehicles ? Math.round((active / totalVehicles) * 100) : 0;

    res.json({
      activeRentals: active,
      availableVehicles: available,
      totalVehicles,
      totalCustomers,
      revenue: revenueAgg[0]?.total || 0,
      fleetUtilization: utilization,
      monthly: monthly.map((m) => ({
        label: `${m._id.y}-${String(m._id.m).padStart(2, '0')}`,
        bookings: m.count,
        revenue: m.revenue,
      })),
    });
  } catch (e) { next(e); }
};

exports.recent = async (_req, res, next) => {
  try {
    const data = await Booking.find().sort({ createdAt: -1 }).limit(8)
      .populate('customer', 'name').populate('vehicle', 'name licensePlate');
    res.json({ data });
  } catch (e) { next(e); }
};
