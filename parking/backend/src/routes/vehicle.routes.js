const r = require('express').Router();
const c = require('../controllers/vehicle.controller');
const { authenticate } = require('../middleware/auth');
r.use(authenticate);
r.get('/', c.list);
r.post('/', c.create);
r.delete('/:id', c.remove);
module.exports = r;
