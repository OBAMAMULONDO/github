const Notification = require('../models/Notification');

exports.mine = async (req, res, next) => {
  try { res.json({ data: await Notification.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(50) }); }
  catch (e) { next(e); }
};
exports.markRead = async (req, res, next) => {
  try { await Notification.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, { read: true }); res.json({ message: 'ok' }); }
  catch (e) { next(e); }
};
exports.markAllRead = async (req, res, next) => {
  try { await Notification.updateMany({ user: req.user._id, read: false }, { read: true }); res.json({ message: 'ok' }); }
  catch (e) { next(e); }
};
