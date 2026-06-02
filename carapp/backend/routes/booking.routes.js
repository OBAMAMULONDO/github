const r = require('express').Router();
const c = require('../controllers/booking.controller');
const { authenticate, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const s = require('../validations/schemas');

r.use(authenticate);

r.get('/me',  c.mine);
r.get('/',    authorize('admin', 'manager'), c.list);
r.post('/',   validate(s.booking), c.create);
r.get('/:id', c.get);
r.patch('/:id/status', authorize('admin', 'manager'), c.updateStatus);
r.post('/:id/cancel',  c.cancel);

module.exports = r;
