const r = require('express').Router();
const c = require('../controllers/dashboardController');
r.get('/metrics', c.metrics);
r.get('/profit-by-product', c.profitByProduct);
module.exports = r;
