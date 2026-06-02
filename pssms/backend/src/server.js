const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || '*' }));
app.use(express.json({ limit: '10mb' }));
app.use(morgan('dev'));
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'PSSMS API' }));

app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/users', require('./routes/user.routes'));
app.use('/api/customers', require('./routes/customer.routes'));
app.use('/api/lots', require('./routes/lot.routes'));
app.use('/api/spaces', require('./routes/space.routes'));
app.use('/api/reservations', require('./routes/reservation.routes'));
app.use('/api/sales', require('./routes/sale.routes'));
app.use('/api/payments', require('./routes/payment.routes'));
app.use('/api/contracts', require('./routes/contract.routes'));
app.use('/api/transfers', require('./routes/transfer.routes'));
app.use('/api/documents', require('./routes/document.routes'));
app.use('/api/notifications', require('./routes/notification.routes'));
app.use('/api/audit', require('./routes/audit.routes'));
app.use('/api/dashboard', require('./routes/dashboard.routes'));
app.use('/api/reports', require('./routes/report.routes'));

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Server error' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`PSSMS API running on port ${PORT}`));
