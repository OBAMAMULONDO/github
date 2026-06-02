const r = require('express').Router();
const c = require('../controllers/document.controller');
const { authenticate } = require('../middleware/auth');
r.use(authenticate);
r.get('/', c.list);
r.post('/', c.upload, c.save);
module.exports = r;
