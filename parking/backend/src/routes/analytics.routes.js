const r = require('express').Router();
const c = require('../controllers/analytics.controller');
const { authenticate, authorize } = require('../middleware/auth');
r.use(authenticate, authorize('admin','parking_manager'));
r.get('/dashboard', c.dashboard);
r.get('/revenue', c.revenue);
r.get('/traffic', c.traffic);
module.exports = r;
