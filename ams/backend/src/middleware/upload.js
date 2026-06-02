const multer = require('multer');
const path = require('path');
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, process.env.UPLOAD_DIR || 'uploads'),
  filename: (_req, file, cb) => cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g, '_'))
});
module.exports = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });
