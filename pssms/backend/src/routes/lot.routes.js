const r = require('express').Router();
const c = require('../controllers/lot.controller');
const { authenticate, authorize } = require('../middleware/auth');
r.use(authenticate);
r.get('/', c.list);
r.post('/', authorize('super_admin','property_manager'), c.create);
r.put('/:id', authorize('super_admin','property_manager'), c.update);
r.delete('/:id', authorize('super_admin'), c.remove);
module.exports = r;
