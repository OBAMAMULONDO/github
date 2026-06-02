require('dotenv').config();
const express = require('express');
const cors = require('cors');
const medicineRoutes = require('./routes/medicines');
const batchRoutes = require('./routes/batches');
const alertRoutes = require('./routes/alerts');
const { startExpiryJob, recalcAlerts } = require('./jobs/expiryJob');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (_, res) => res.json({ ok: true, ts: new Date() }));
app.use('/api/medicines', medicineRoutes);
app.use('/api/batches', batchRoutes);
app.use('/api/alerts', alertRoutes);

// Manual trigger to recompute alerts (useful for demos / testing)
app.post('/api/jobs/recalc', async (_req, res, next) => {
  try { const r = await recalcAlerts(); res.json(r); } catch (e) { next(e); }
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Server error' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, async () => {
  console.log(`API listening on http://localhost:${PORT}`);
  try { await recalcAlerts(); } catch (e) { console.error('Initial recalc failed:', e.message); }
  startExpiryJob();
});
