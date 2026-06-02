const r = require('express').Router();
const c = require('../controllers/salesController');
r.get('/', c.list);
r.post('/checkout', c.checkout);
module.exports = r;
