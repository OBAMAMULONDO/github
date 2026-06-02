const r = require('express').Router();
const c = require('../controllers/transfer.controller');
const { authenticate, authorize } = require('../middleware/auth');
r.use(authenticate);
r.get('/', c.list);
r.post('/', authorize('super_admin','property_manager','sales_agent'), c.create);
r.patch('/:id/complete', authorize('super_admin','property_manager'), c.complete);
module.exports = r;
