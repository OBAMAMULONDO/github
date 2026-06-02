const r = require('express').Router();
const c = require('../controllers/vehicle.controller');
const { authenticate, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');
const validate = require('../middleware/validate');
const s = require('../validations/schemas');

// Public catalog
r.get('/',    c.list);
r.get('/:id', c.get);
r.get('/:id/availability', c.availability);

// Admin / manager
r.post('/',     authenticate, authorize('admin', 'manager'), upload.array('images', 8), validate(s.vehicle), c.create);
r.put('/:id',   authenticate, authorize('admin', 'manager'), upload.array('images', 8), c.update);
r.delete('/:id',authenticate, authorize('admin'),            c.remove);

module.exports = r;
