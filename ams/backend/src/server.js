require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
const logger = require('./utils/logger');
const errorHandler = require('./middleware/errorHandler');

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));
app.use('/uploads', express.static(path.join(__dirname, '..', process.env.UPLOAD_DIR || 'uploads')));

app.get('/api/health', (_req, res) => res.json({ status: 'ok', time: new Date() }));

app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/users', require('./routes/users.routes'));
app.use('/api/departments', require('./routes/departments.routes'));
app.use('/api/locations', require('./routes/locations.routes'));
app.use('/api/categories', require('./routes/categories.routes'));
app.use('/api/assets', require('./routes/assets.routes'));
app.use('/api/assignments', require('./routes/assignments.routes'));
app.use('/api/movements', require('./routes/movements.routes'));
app.use('/api/maintenance', require('./routes/maintenance.routes'));
app.use('/api/barcode', require('./routes/barcode.routes'));
app.use('/api/scans', require('./routes/scans.routes'));
app.use('/api/reports', require('./routes/reports.routes'));
app.use('/api/dashboard', require('./routes/dashboard.routes'));
app.use('/api/audit', require('./routes/audit.routes'));

app.use(errorHandler);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => logger.info(`API running on :${PORT}`));
