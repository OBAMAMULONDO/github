const r = require('express').Router();
const c = require('../controllers/report.controller');
const { protect, authorize } = require('../middleware/auth');
r.get('/dashboard',      protect, authorize('admin','manager'), c.dashboard);
r.get('/bookings.csv',   protect, authorize('admin','manager'), c.exportCsv);
module.exports = r;
