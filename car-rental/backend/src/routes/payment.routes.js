const r = require('express').Router();
const c = require('../controllers/payment.controller');
const { protect, authorize } = require('../middleware/auth');
r.post('/intent',  protect, c.createIntent);
r.post('/webhook', c.webhook);
r.get('/',         protect, authorize('admin'), c.list);
module.exports = r;
