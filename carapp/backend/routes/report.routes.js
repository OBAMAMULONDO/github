const r = require('express').Router();
const c = require('../controllers/report.controller');
const { authenticate, authorize } = require('../middleware/auth');

r.use(authenticate);
r.get('/bookings.csv', authorize('admin', 'manager'), c.bookingsCsv);
r.get('/vehicles.csv', authorize('admin', 'manager'), c.vehiclesCsv);
r.get('/invoice/:id.pdf', c.invoicePdf);

module.exports = r;
