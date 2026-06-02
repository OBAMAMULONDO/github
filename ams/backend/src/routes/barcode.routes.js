const r = require('express').Router();
const c = require('../controllers/barcode.controller');
const { authenticate } = require('../middleware/auth');
r.get('/png/:code', c.png);
r.get('/pdf/:code', c.pdf);
r.post('/pdf', authenticate, c.pdf);
r.post('/bulk', authenticate, c.bulkGenerate);
r.post('/scan', authenticate, c.scan);
module.exports = r;
