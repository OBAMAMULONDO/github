const Driver = require('../models/Driver');
exports.list   = async (_req, res) => res.json(await Driver.find().sort({ createdAt: -1 }));
exports.create = async (req, res) => res.status(201).json(await Driver.create(req.body));
exports.update = async (req, res) => res.json(await Driver.findByIdAndUpdate(req.params.id, req.body, { new: true }));
exports.remove = async (req, res) => { await Driver.findByIdAndDelete(req.params.id); res.json({ ok: true }); };
