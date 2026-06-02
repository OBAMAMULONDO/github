const r = require('express').Router();
const c = require('../controllers/reservation.controller');
const { authenticate, authorize } = require('../middleware/auth');
r.use(authenticate);
r.get('/', c.list);
r.post('/', authorize('super_admin','sales_agent'), c.create);
r.patch('/:id/cancel', authorize('super_admin','sales_agent'), c.cancel);
module.exports = r;
