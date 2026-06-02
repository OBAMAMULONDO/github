const pool = require('../config/db');
const PDFDocument = require('pdfkit');
const ExcelJS = require('exceljs');

async function fetchSales() {
  const [rows] = await pool.query(`SELECT sa.id, s.code AS space, c.full_name AS customer, sa.total_price, sa.payment_plan, sa.status, sa.sold_at
    FROM sales sa JOIN parking_spaces s ON s.id=sa.space_id JOIN customers c ON c.id=sa.customer_id ORDER BY sa.id DESC`);
  return rows;
}

exports.salesPdf = async (_req, res) => {
  const rows = await fetchSales();
  const doc = new PDFDocument({ margin: 40 });
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'attachment; filename=sales-report.pdf');
  doc.pipe(res);
  doc.fontSize(18).text('PSSMS — Sales Report', { align: 'center' }).moveDown();
  doc.fontSize(10).text(`Generated: ${new Date().toLocaleString()}`).moveDown();
  rows.forEach(r => doc.text(`#${r.id}  ${r.space}  |  ${r.customer}  |  $${r.total_price}  |  ${r.status}  |  ${r.payment_plan}`));
  doc.moveDown().fontSize(12).text(`Total sales: ${rows.length}`);
  doc.end();
};

exports.salesExcel = async (_req, res) => {
  const rows = await fetchSales();
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet('Sales');
  ws.columns = [
    { header: 'ID', key: 'id', width: 8 },
    { header: 'Space', key: 'space', width: 12 },
    { header: 'Customer', key: 'customer', width: 25 },
    { header: 'Total Price', key: 'total_price', width: 15 },
    { header: 'Plan', key: 'payment_plan', width: 14 },
    { header: 'Status', key: 'status', width: 12 },
    { header: 'Sold At', key: 'sold_at', width: 22 },
  ];
  ws.getRow(1).font = { bold: true };
  rows.forEach(r => ws.addRow(r));
  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.setHeader('Content-Disposition', 'attachment; filename=sales-report.xlsx');
  await wb.xlsx.write(res);
  res.end();
};

exports.salesCsv = async (_req, res) => {
  const rows = await fetchSales();
  const header = 'ID,Space,Customer,TotalPrice,Plan,Status,SoldAt';
  const body = rows.map(r => [r.id, r.space, `"${r.customer}"`, r.total_price, r.payment_plan, r.status, r.sold_at].join(','));
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename=sales-report.csv');
  res.send([header, ...body].join('\n'));
};
