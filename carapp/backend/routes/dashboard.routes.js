const r = require('express').Router();
const c = require('../controllers/dashboard.controller');
const { authenticate, authorize } = require('../middleware/auth');

r.use(authenticate, authorize('admin', 'manager'));
r.get('/stats',  c.stats);
r.get('/recent', c.recent);

module.exports = r;
