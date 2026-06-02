const express = require('express');
const cors = require('cors');
require('dotenv').config();

const products = require('./routes/products');
const sales    = require('./routes/sales');
const dashboard= require('./routes/dashboard');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (_, res) => res.json({ status: 'Retail Portal API running' }));
app.use('/api/products', products);
app.use('/api/sales', sales);
app.use('/api/dashboard', dashboard);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Server error' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Retail API on http://localhost:${PORT}`));
