const r = require('express').Router();
const c = require('../controllers/reservation.controller');
const { authenticate } = require('../middleware/auth');
r.use(authenticate);
r.get('/', c.myHistory);
r.get('/active', c.active);
r.post('/', c.create);                 // auto-assign optional
r.post('/:id/checkin', c.checkin);
r.post('/:id/checkout', c.checkout);
r.post('/:id/cancel', c.cancel);
module.exports = r;
