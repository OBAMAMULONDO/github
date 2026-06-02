import jsPDF from 'jspdf';
import 'jspdf-autotable';

export function exportToPdf({ title = 'Report', columns = [], rows = [], filename = 'report.pdf' }) {
  const doc = new jsPDF({ orientation: 'landscape' });
  doc.setFontSize(16);
  doc.text(title, 14, 16);

  doc.autoTable({
    startY: 22,
    columns: columns.map((c) => ({ header: c.header || c.key || String(c), dataKey: c.key || String(c) })),
    body: rows,
    styles: { fontSize: 10, cellPadding: 3 },
    headStyles: { fillColor: [39, 86, 224], textColor: 255 },
    alternateRowStyles: { fillColor: [245, 247, 255] },
  });

  doc.save(filename);
}
