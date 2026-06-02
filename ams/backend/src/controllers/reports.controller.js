const db = require('../config/db');
const PDFDocument = require('pdfkit');

exports.inventorySummary = async (_req, res) => {
  const [rows] = await db.query('SELECT status, COUNT(*) total, SUM(purchase_cost) value FROM assets GROUP BY status');
  res.json(rows);
};
exports.valuation = async (_req, res) => {
  const [rows] = await db.query('SELECT c.name category, SUM(a.purchase_cost) total FROM assets a LEFT JOIN asset_categories c ON c.id=a.category_id GROUP BY c.id');
  res.json(rows);
};
exports.exportPdf = async (req, res) => {
  const [rows] = await db.query('SELECT id, asset_tag, asset_name, status FROM assets LIMIT 200');
  const doc = new PDFDocument();
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'attachment; filename=inventory.pdf');
  doc.pipe(res);
  doc.fontSize(18).text('Inventory Report', { align: 'center' }).moveDown();
  rows.forEach(r => doc.fontSize(10).text(`${r.asset_tag}  ${r.asset_name}  [${r.status}]`));
  doc.end();
};
