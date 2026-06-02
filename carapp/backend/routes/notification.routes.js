const r = require('express').Router();
const c = require('../controllers/notification.controller');
const { authenticate } = require('../middleware/auth');

r.use(authenticate);
r.get('/', c.mine);
r.post('/read-all', c.markAllRead);
r.post('/:id/read', c.markRead);

module.exports = r;
