const r = require('express').Router();
const { authenticate } = require('../middleware/auth');
const c = require('../controllers/reports.controller');
r.get('/inventory-summary', authenticate, c.inventorySummary);
r.get('/valuation', authenticate, c.valuation);
r.get('/export-pdf', authenticate, c.exportPdf);
module.exports = r;
