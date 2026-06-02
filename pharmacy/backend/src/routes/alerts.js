const router = require('express').Router();
const c = require('../controllers/alertController');
router.get('/summary', c.summary);
module.exports = router;
