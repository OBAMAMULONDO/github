const r = require('express').Router();
const c = require('../controllers/maintenance.controller');
const { protect, authorize } = require('../middleware/auth');
r.get('/',       protect, authorize('admin','manager'), c.list);
r.post('/',      protect, authorize('admin','manager'), c.create);
r.delete('/:id', protect, authorize('admin'), c.remove);
module.exports = r;
