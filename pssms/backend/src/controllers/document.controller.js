const pool = require('../config/db');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const dir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
const storage = multer.diskStorage({
  destination: (_r, _f, cb) => cb(null, dir),
  filename: (_r, file, cb) => cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g, '_')),
});
exports.upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } }).single('file');
exports.save = async (req, res) => {
  const { entity_type, entity_id } = req.body;
  if (!req.file) return res.status(400).json({ message: 'No file' });
  const [r] = await pool.query(
    'INSERT INTO documents (entity_type,entity_id,file_name,file_path,uploaded_by) VALUES (?,?,?,?,?)',
    [entity_type, entity_id, req.file.originalname, '/uploads/' + req.file.filename, req.user.id]);
  res.status(201).json({ id: r.insertId, path: '/uploads/' + req.file.filename });
};
exports.list = async (req, res) => {
  const { entity_type, entity_id } = req.query;
  const [rows] = await pool.query('SELECT * FROM documents WHERE entity_type=? AND entity_id=? ORDER BY id DESC',
    [entity_type, entity_id]);
  res.json(rows);
};
