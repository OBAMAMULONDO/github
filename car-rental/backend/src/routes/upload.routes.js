const r = require('express').Router();
const upload = require('../middleware/upload');
const { protect } = require('../middleware/auth');
r.post('/', protect, upload.array('files', 10), (req, res) => {
  res.json({ files: req.files.map(f => ({ name: f.originalname, url: `/uploads/${f.filename}` })) });
});
module.exports = r;
