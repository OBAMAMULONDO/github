const bwipjs = require('bwip-js');
const PDFDocument = require('pdfkit');
const db = require('../config/db');

exports.png = async (req, res) => {
  try {
    const png = await bwipjs.toBuffer({ bcid: 'code128', text: req.params.code, scale: 3, height: 12, includetext: true, textxalign: 'center' });
    res.set('Content-Type', 'image/png').send(png);
  } catch (e) { res.status(400).json({ message: e.message }); }
};

exports.pdf = async (req, res) => {
  const codes = (req.body.codes || [req.params.code]).filter(Boolean);
  const doc = new PDFDocument({ size: 'A4', margin: 30 });
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'attachment; filename=barcodes.pdf');
  doc.pipe(res);
  let y = 30;
  for (const code of codes) {
    const png = await bwipjs.toBuffer({ bcid: 'code128', text: code, scale: 3, height: 12, includetext: true });
    if (y > 750) { doc.addPage(); y = 30; }
    doc.image(png, 30, y, { width: 220 });
    y += 110;
  }
  doc.end();
};

exports.bulkGenerate = async (req, res) => {
  const { count = 10, prefix = 'BC' } = req.body;
  const codes = [];
  for (let i = 0; i < count; i++) codes.push(`${prefix}${Date.now()}${i}`);
  res.json({ codes });
};

exports.scan = async (req, res) => {
  const { barcode, device_info } = req.body;
  const [rows] = await db.query('SELECT * FROM assets WHERE barcode_number=?', [barcode]);
  if (!rows[0]) return res.status(404).json({ message: 'Asset not found' });
  await db.query('INSERT INTO barcode_scans (asset_id, scanned_by, device_info) VALUES (?,?,?)', [rows[0].id, req.user.id, device_info || null]);
  res.json({ asset: rows[0] });
};
