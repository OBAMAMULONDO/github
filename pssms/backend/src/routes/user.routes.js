const r = require('express').Router();
const c = require('../controllers/user.controller');
const { authenticate, authorize } = require('../middleware/auth');
r.use(authenticate, authorize('super_admin'));
r.get('/', c.list);
r.post('/', c.create);
r.patch('/:id/status', c.setStatus);
module.exports = r;
