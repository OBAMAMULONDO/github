const r = require('express').Router();
const c = require('../controllers/report.controller');
const { authenticate, authorize } = require('../middleware/auth');
r.use(authenticate, authorize('super_admin','sales_agent','property_manager'));
r.get('/sales/pdf', c.salesPdf);
r.get('/sales/excel', c.salesExcel);
r.get('/sales/csv', c.salesCsv);
module.exports = r;
