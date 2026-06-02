const Maintenance = require('../models/Maintenance');
exports.list   = async (req, res) => {
  const filter = req.query.vehicle ? { vehicle: req.query.vehicle } : {};
  res.json(await Maintenance.find(filter).populate('vehicle').sort({ date: -1 }));
};
exports.create = async (req, res) => res.status(201).json(await Maintenance.create(req.body));
exports.remove = async (req, res) => { await Maintenance.findByIdAndDelete(req.params.id); res.json({ ok: true }); };
