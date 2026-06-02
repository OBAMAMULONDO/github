const r = require('express').Router();
const c = require('../controllers/user.controller');
const { authenticate, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

r.use(authenticate);

r.post('/me/documents', upload.single('file'), c.uploadDocument);
r.get('/',     authorize('admin', 'manager'), c.list);
r.get('/:id',  authorize('admin', 'manager'), c.get);
r.put('/:id',  authorize('admin', 'manager'), upload.single('avatar'), c.update);
r.delete('/:id', authorize('admin'), c.remove);

module.exports = r;
