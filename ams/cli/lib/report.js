const chalk = require('chalk');
const fs = require('fs');
const api = require('./api');
const handle = fn => async (...a) => { try { await fn(...a); } catch (e) { console.error(chalk.red('Error:'), e.response?.data?.message || e.message); } };
exports.generate = handle(async () => {
  const { data } = await api.get('/reports/inventory-summary');
  console.log(chalk.bold('\nInventory Summary'));
  data.forEach(r => console.log(`${r.status.padEnd(12)} ${String(r.total).padStart(5)}  $${Number(r.value||0).toFixed(2)}`));
});
exports.exp = handle(async (format) => {
  const res = await api.get('/reports/export-pdf', { responseType:'arraybuffer' });
  const file = `inventory.${format||'pdf'}`;
  fs.writeFileSync(file, res.data);
  console.log(chalk.green('Exported '+file));
});
