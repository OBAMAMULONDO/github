const r = require('express').Router();
const c = require('../controllers/auth.controller');
r.post('/register', c.register);
r.post('/login', c.login);
r.get('/me', require('../middleware/auth').authenticate, c.me);
module.exports = r;
