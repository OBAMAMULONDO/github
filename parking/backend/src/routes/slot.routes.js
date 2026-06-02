const r = require('express').Router();
const c = require('../controllers/slot.controller');
const { authenticate, authorize } = require('../middleware/auth');
r.get('/', c.list);                          // search + filter
r.get('/:id', c.get);
r.post('/', authenticate, authorize('admin','parking_manager'), c.create);
r.put('/:id', authenticate, authorize('admin','parking_manager'), c.update);
r.delete('/:id', authenticate, authorize('admin'), c.remove);
r.post('/:id/occupy', authenticate, authorize('admin','parking_manager','security_officer'), c.occupy);
r.post('/:id/release', authenticate, authorize('admin','parking_manager','security_officer'), c.release);
module.exports = r;
