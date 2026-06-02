const router = require('express').Router();
const c = require('../controllers/batchController');
router.get('/', c.list);
router.post('/', c.create);
router.delete('/:id', c.remove);
router.post('/recalc', c.recalc);
module.exports = router;
