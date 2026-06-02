const r = require('express').Router();
const c = require('../controllers/payment.controller');
const { authenticate, authorize } = require('../middleware/auth');
r.use(authenticate);
r.get('/', c.list);
r.post('/', authorize('super_admin','sales_agent'), c.create);
module.exports = r;
