const router = require('express').Router();
const c = require('../controllers/activity.controller');

router.get('/', c.list);

module.exports = router;
