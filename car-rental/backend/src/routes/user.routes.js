const r = require('express').Router();
const c = require('../controllers/user.controller');
const { protect, authorize } = require('../middleware/auth');
r.put('/me', protect, c.updateMe);
r.get('/',          protect, authorize('admin','manager'), c.list);
r.get('/:id',       protect, authorize('admin','manager'), c.get);
r.put('/:id',       protect, authorize('admin'), c.update);
r.delete('/:id',    protect, authorize('admin'), c.remove);
module.exports = r;
