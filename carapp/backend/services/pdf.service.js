const PDFDocument = require('pdfkit');

exports.streamInvoice = (res, b) => {
  const doc = new PDFDocument({ size: 'A4', margin: 48 });
  doc.pipe(res);

  doc.fillColor('#0f172a').fontSize(22).text('DriveGo', { align: 'left' });
  doc.fillColor('#64748b').fontSize(10).text('Car Rental Invoice', { align: 'left' });
  doc.moveDown();

  doc.fillColor('#0f172a').fontSize(12).text(`Invoice #: ${b.bookingNumber}`);
  doc.text(`Issued: ${new Date().toLocaleDateString()}`);
  doc.text(`Status: ${b.paymentStatus.toUpperCase()}`);
  doc.moveDown();

  doc.fontSize(11).fillColor('#475569').text('Billed to:');
  doc.fillColor('#0f172a').fontSize(12).text(b.customer.name).text(b.customer.email);
  doc.moveDown();

  doc.fontSize(11).fillColor('#475569').text('Vehicle:');
  doc.fillColor('#0f172a').fontSize(12)
    .text(`${b.vehicle.name} (${b.vehicle.licensePlate})`)
    .text(`${b.vehicle.make} ${b.vehicle.model} · ${b.vehicle.year}`);
  doc.moveDown();

  doc.fontSize(11).fillColor('#475569').text('Rental period:');
  doc.fillColor('#0f172a').fontSize(12)
    .text(`${new Date(b.pickupDate).toLocaleString()} → ${new Date(b.returnDate).toLocaleString()}`)
    .text(`${b.days} day(s)`);
  doc.moveDown();

  const tableTop = doc.y + 10;
  doc.fontSize(11).fillColor('#475569');
  doc.text('Description', 50, tableTop);
  doc.text('Qty', 320, tableTop, { width: 60, align: 'right' });
  doc.text('Unit', 380, tableTop, { width: 70, align: 'right' });
  doc.text('Amount', 460, tableTop, { width: 90, align: 'right' });
  doc.moveTo(50, tableTop + 15).lineTo(550, tableTop + 15).strokeColor('#e2e8f0').stroke();

  const rowY = tableTop + 25;
  doc.fillColor('#0f172a').fontSize(11);
  doc.text(`Rental — ${b.vehicle.name}`, 50, rowY);
  doc.text(String(b.days), 320, rowY, { width: 60, align: 'right' });
  doc.text(`$${b.pricePerDay?.toFixed?.(2) || b.pricePerDay}`, 380, rowY, { width: 70, align: 'right' });
  doc.text(`$${b.subtotal.toFixed(2)}`, 460, rowY, { width: 90, align: 'right' });

  let y = rowY + 30;
  doc.text('Tax', 380, y, { width: 70, align: 'right' });
  doc.text(`$${b.tax.toFixed(2)}`, 460, y, { width: 90, align: 'right' });
  y += 20;
  doc.font('Helvetica-Bold').fontSize(13);
  doc.text('Total', 380, y, { width: 70, align: 'right' });
  doc.text(`$${b.totalAmount.toFixed(2)}`, 460, y, { width: 90, align: 'right' });

  doc.font('Helvetica').fontSize(9).fillColor('#94a3b8')
    .text('Thank you for choosing DriveGo.', 50, 780, { align: 'center', width: 500 });

  doc.end();
};
