const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
const rateLimit = require('express-rate-limit');

const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(cors({ origin: process.env.CLIENT_URL || '*', credentials: true }));
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));
app.use('/api/', rateLimit({ windowMs: 15 * 60 * 1000, max: 600 }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get('/api/health', (_req, res) => res.json({ ok: true, ts: Date.now() }));

app.use('/api/auth',          require('./routes/auth.routes'));
app.use('/api/vehicles',      require('./routes/vehicle.routes'));
app.use('/api/bookings',      require('./routes/booking.routes'));
app.use('/api/categories',    require('./routes/category.routes'));
app.use('/api/users',         require('./routes/user.routes'));
app.use('/api/dashboard',     require('./routes/dashboard.routes'));
app.use('/api/fleet',         require('./routes/fleet.routes'));
app.use('/api/notifications', require('./routes/notification.routes'));
app.use('/api/reports',       require('./routes/report.routes'));

app.use((_req, res) => res.status(404).json({ message: 'Not Found' }));
app.use(errorHandler);

module.exports = app;
