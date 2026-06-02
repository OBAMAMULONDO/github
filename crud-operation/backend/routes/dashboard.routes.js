const router = require('express').Router();
const c = require('../controllers/dashboard.controller');

router.get('/stats', c.stats);
router.get('/activities', c.activities);

module.exports = router;
