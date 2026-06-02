const r = require('express').Router();
const c = require('../controllers/auth.controller');
const { authenticate } = require('../middleware/auth');
const validate = require('../middleware/validate');
const s = require('../validations/schemas');

r.post('/register',        validate(s.register), c.register);
r.post('/login',           validate(s.login),    c.login);
r.get( '/me',              authenticate,         c.me);
r.post('/forgot-password',                        c.forgotPassword);
r.post('/reset-password',                         c.resetPassword);

module.exports = r;
