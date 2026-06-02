const r = require('express').Router();
const c = require('../controllers/driver.controller');
const { protect, authorize } = require('../middleware/auth');
r.get('/', c.list);
r.post('/',      protect, authorize('admin','manager'), c.create);
r.put('/:id',    protect, authorize('admin','manager'), c.update);
r.delete('/:id', protect, authorize('admin'), c.remove);
module.exports = r;
