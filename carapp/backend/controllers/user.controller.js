const User = require('../models/User');
const bcrypt = require('bcryptjs');

exports.list = async (req, res, next) => {
  try {
    const { search, role, page = 1, limit = 20 } = req.query;
    const q = {};
    if (role) q.role = role;
    if (search) q.$or = [
      { name: new RegExp(search, 'i') },
      { email: new RegExp(search, 'i') },
    ];
    const skip = (Number(page) - 1) * Number(limit);
    const [data, total] = await Promise.all([
      User.find(q).select('-passwordHash').skip(skip).limit(Number(limit)).sort({ createdAt: -1 }),
      User.countDocuments(q),
    ]);
    res.json({ data, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
  } catch (e) { next(e); }
};

exports.get = async (req, res, next) => {
  try {
    const u = await User.findById(req.params.id).select('-passwordHash');
    if (!u) return res.status(404).json({ message: 'Not found' });
    res.json({ data: u });
  } catch (e) { next(e); }
};

exports.update = async (req, res, next) => {
  try {
    const update = { ...req.body };
    if (update.password) { update.passwordHash = await bcrypt.hash(update.password, 10); delete update.password; }
    if (req.file) update.avatar = `/uploads/${req.file.filename}`;
    const u = await User.findByIdAndUpdate(req.params.id, update, { new: true }).select('-passwordHash');
    res.json({ data: u });
  } catch (e) { next(e); }
};

exports.remove = async (req, res, next) => { try { await User.findByIdAndUpdate(req.params.id, { status: 'inactive' }); res.json({ message: 'Deactivated' }); } catch (e) { next(e); } };

exports.uploadDocument = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'File required' });
    const doc = { name: req.body.name || req.file.originalname, url: `/uploads/${req.file.filename}`, type: req.body.type || 'document', uploadedAt: new Date() };
    const u = await User.findByIdAndUpdate(req.user._id, { $push: { documents: doc } }, { new: true }).select('-passwordHash');
    res.json({ data: u });
  } catch (e) { next(e); }
};
