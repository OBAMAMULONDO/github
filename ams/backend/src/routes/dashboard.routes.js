const r = require('express').Router();
const { authenticate } = require('../middleware/auth');
const c = require('../controllers/dashboard.controller');
r.get('/summary', authenticate, c.summary);
module.exports = r;
