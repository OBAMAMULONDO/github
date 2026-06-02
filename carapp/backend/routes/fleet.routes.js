const r = require('express').Router();
const c = require('../controllers/fleet.controller');
const { authenticate, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

r.use(authenticate);

r.get('/maintenance/:vehicleId?', authorize('admin', 'manager'), c.listMaintenance);
r.post('/maintenance/:vehicleId', authorize('admin', 'manager'), c.addMaintenance);

r.get('/damage', authorize('admin', 'manager'), c.listDamage);
r.post('/damage', upload.array('images', 5), c.addDamage);

module.exports = r;
