const Category = require('../models/Category');
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

exports.list  = async (_req, res, next) => { try { res.json({ data: await Category.find().sort('name') }); } catch (e) { next(e); } };
exports.create = async (req, res, next) => {
  try {
    const c = await Category.create({ ...req.body, slug: slugify(req.body.name) });
    res.status(201).json({ data: c });
  } catch (e) { next(e); }
};
exports.update = async (req, res, next) => {
  try {
    const update = { ...req.body };
    if (req.body.name) update.slug = slugify(req.body.name);
    res.json({ data: await Category.findByIdAndUpdate(req.params.id, update, { new: true }) });
  } catch (e) { next(e); }
};
exports.remove = async (req, res, next) => { try { await Category.findByIdAndDelete(req.params.id); res.json({ message: 'Deleted' }); } catch (e) { next(e); } };
