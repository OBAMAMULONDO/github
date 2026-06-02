const r = require('express').Router();
const c = require('../controllers/contract.controller');
const { authenticate } = require('../middleware/auth');
r.use(authenticate);
r.get('/', c.list);
r.patch('/:id/sign', c.sign);
module.exports = r;
