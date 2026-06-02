const Maintenance = require('../models/Maintenance');
const Damage = require('../models/Damage');
const Vehicle = require('../models/Vehicle');

exports.listMaintenance = async (req, res, next) => {
  try {
    const q = req.params.vehicleId ? { vehicle: req.params.vehicleId } : {};
    res.json({ data: await Maintenance.find(q).populate('vehicle', 'name licensePlate').sort({ performedAt: -1 }) });
  } catch (e) { next(e); }
};
exports.addMaintenance = async (req, res, next) => {
  try {
    const m = await Maintenance.create({ ...req.body, vehicle: req.params.vehicleId });
    if (req.body.nextDueAt) await Vehicle.findByIdAndUpdate(req.params.vehicleId, { nextServiceDate: req.body.nextDueAt });
    res.status(201).json({ data: m });
  } catch (e) { next(e); }
};

exports.listDamage = async (_req, res, next) => {
  try {
    res.json({ data: await Damage.find().populate('vehicle', 'name licensePlate').populate('reportedBy', 'name').sort({ createdAt: -1 }) });
  } catch (e) { next(e); }
};
exports.addDamage = async (req, res, next) => {
  try {
    const images = (req.files || []).map((f) => `/uploads/${f.filename}`);
    const d = await Damage.create({ ...req.body, images, reportedBy: req.user._id });
    res.status(201).json({ data: d });
  } catch (e) { next(e); }
};
