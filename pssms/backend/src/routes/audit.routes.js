const r = require('express').Router();
const c = require('../controllers/audit.controller');
const { authenticate, authorize } = require('../middleware/auth');
r.get('/', authenticate, authorize('super_admin'), c.list);
module.exports = r;
