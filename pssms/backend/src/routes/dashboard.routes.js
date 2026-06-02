const r = require('express').Router();
const c = require('../controllers/dashboard.controller');
const { authenticate } = require('../middleware/auth');
r.get('/stats', authenticate, c.stats);
module.exports = r;
