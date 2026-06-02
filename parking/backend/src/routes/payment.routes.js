const r = require('express').Router();
const { authenticate } = require('../middleware/auth');
const c = require('../controllers/payment.controller');
r.post('/intent', authenticate, c.createIntent);
module.exports = r;
