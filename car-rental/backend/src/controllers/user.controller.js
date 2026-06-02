const User = require('../models/User');
exports.list   = async (_req, res) => res.json(await User.find().sort({ createdAt: -1 }));
exports.get    = async (req, res) => res.json(await User.findById(req.params.id));
exports.update = async (req, res) => res.json(await User.findByIdAndUpdate(req.params.id, req.body, { new: true }));
exports.remove = async (req, res) => { await User.findByIdAndDelete(req.params.id); res.json({ ok: true }); };
exports.updateMe = async (req, res) => res.json(await User.findByIdAndUpdate(req.user._id, req.body, { new: true }));
