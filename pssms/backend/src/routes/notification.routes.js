const r = require('express').Router();
const c = require('../controllers/notification.controller');
const { authenticate } = require('../middleware/auth');
r.use(authenticate);
r.get('/', c.list);
r.patch('/:id/read', c.markRead);
module.exports = r;
