const PDFDocument = require('pdfkit');

function header(doc, title) {
  doc.fontSize(22).fillColor('#0f172a').text('🚗 Car Rental', { align: 'left' });
  doc.fontSize(16).fillColor('#64748b').text(title, { align: 'right' }).moveDown();
  doc.moveTo(50, doc.y).lineTo(545, doc.y).strokeColor('#e2e8f0').stroke().moveDown();
}

exports.generateInvoicePDF = (b) => {
  const doc = new PDFDocument({ margin: 50 });
  header(doc, `Invoice #${b.bookingNumber}`);
  doc.fontSize(11).fillColor('#0f172a');
  doc.text(`Customer: ${b.customer?.name || ''}`);
  doc.text(`Email: ${b.customer?.email || ''}`);
  doc.text(`Vehicle: ${b.vehicle?.make} ${b.vehicle?.model} (${b.vehicle?.licensePlate})`);
  doc.text(`Pickup: ${new Date(b.pickupDate).toLocaleString()}`);
  doc.text(`Return: ${new Date(b.returnDate).toLocaleString()}`).moveDown();
  doc.text(`Days: ${b.totalDays}     Rate: $${b.pricePerDay}/day`);
  doc.text(`Subtotal: $${b.subtotal?.toFixed(2)}`);
  doc.text(`Taxes:    $${b.taxes?.toFixed(2)}`);
  doc.text(`Insurance:$${Number(b.insurance || 0).toFixed(2)}`).moveDown();
  doc.fontSize(14).fillColor('#0f766e').text(`TOTAL: $${b.totalAmount?.toFixed(2)}`, { align: 'right' });
  doc.end();
  return doc;
};

exports.generateAgreementPDF = (b) => {
  const doc = new PDFDocument({ margin: 50 });
  header(doc, `Rental Agreement #${b.bookingNumber}`);
  doc.fontSize(11).text(
    `This Rental Agreement is entered between Car Rental ("Lessor") and ${b.customer?.name} ("Renter") ` +
    `for the vehicle ${b.vehicle?.make} ${b.vehicle?.model} (${b.vehicle?.licensePlate}), ` +
    `from ${new Date(b.pickupDate).toDateString()} to ${new Date(b.returnDate).toDateString()}.`
  ).moveDown();
  doc.text('1. The Renter agrees to return the vehicle in the same condition as received.');
  doc.text('2. The Renter is liable for any damage during the rental period.');
  doc.text('3. The vehicle may not be used for illegal purposes or sub-leased.');
  doc.text('4. Late returns incur a fee of 10% of the daily rate per hour.').moveDown(2);
  doc.text('Signature: ___________________________      Date: _______________');
  doc.end();
  return doc;
};
