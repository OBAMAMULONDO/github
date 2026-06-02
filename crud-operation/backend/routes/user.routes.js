const router = require('express').Router();
const c = require('../controllers/user.controller');
const upload = require('../middleware/upload');

router.get('/', c.list);
router.get('/:id', c.get);
router.post('/', upload.single('avatar'), c.create);
router.put('/:id', upload.single('avatar'), c.update);
router.delete('/bulk', c.bulkDelete);
router.delete('/:id', c.remove);

module.exports = router;
