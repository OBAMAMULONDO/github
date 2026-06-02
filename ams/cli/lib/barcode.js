const chalk = require('chalk');
const fs = require('fs');
const api = require('./api');

const handle = fn => async (...a) => { try { await fn(...a); } catch (e) { console.error(chalk.red('Error:'), e.response?.data?.message || e.message); } };

exports.generate = handle(async (code) => {
  const res = await api.get('/barcode/png/'+code, { responseType:'arraybuffer' });
  fs.writeFileSync(`barcode-${code}.png`, res.data);
  console.log(chalk.green(`Saved barcode-${code}.png`));
});
exports.print = handle(async (code) => {
  const res = await api.get('/barcode/pdf/'+code, { responseType:'arraybuffer' });
  fs.writeFileSync(`barcode-${code}.pdf`, res.data);
  console.log(chalk.green(`Saved barcode-${code}.pdf`));
});
exports.scan = handle(async (code) => {
  const { data } = await api.post('/barcode/scan', { barcode: code, device_info: 'cli' });
  console.log(chalk.green('Found:'), data.asset.asset_name);
});
