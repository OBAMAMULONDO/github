const r = require('express').Router();
const c = require('../controllers/category.controller');
const { authenticate, authorize } = require('../middleware/auth');

r.get('/', c.list);
r.post('/',   authenticate, authorize('admin', 'manager'), c.create);
r.put('/:id', authenticate, authorize('admin', 'manager'), c.update);
r.delete('/:id', authenticate, authorize('admin'), c.remove);

module.exports = r;
