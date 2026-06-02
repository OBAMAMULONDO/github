const chalk = require('chalk');
const inquirer = require('inquirer');
const cliProgress = require('cli-progress');
const api = require('./api');

const handle = fn => async (...a) => { try { await fn(...a); } catch (e) { console.error(chalk.red('Error:'), e.response?.data?.message || e.message); } };

exports.list = handle(async () => {
  const { data } = await api.get('/assets');
  data.forEach(a => console.log(`${chalk.cyan(a.asset_tag)}  ${a.asset_name}  ${chalk.gray(a.barcode_number)}  [${a.status}]`));
  console.log(chalk.green(`\nTotal: ${data.length}`));
});

exports.create = handle(async () => {
  const ans = await inquirer.prompt([
    { name:'asset_name', message:'Asset name:', validate:v=>!!v||'Required' },
    { name:'asset_tag', message:'Asset tag (blank=auto):' },
    { name:'barcode_number', message:'Barcode (blank=auto):' },
    { name:'status', type:'list', choices:['active','assigned','maintenance','retired'], default:'active' }
  ]);
  const bar = new cliProgress.SingleBar({}); bar.start(1, 0);
  const { data } = await api.post('/assets', ans); bar.update(1); bar.stop();
  console.log(chalk.green('Created asset id'), data.id);
});

exports.update = handle(async (id) => {
  const ans = await inquirer.prompt([{ name:'asset_name', message:'New name:' }, { name:'status', message:'New status:' }]);
  await api.put('/assets/'+id, ans); console.log(chalk.green('Updated'));
});

exports.remove = handle(async (id) => {
  const { ok } = await inquirer.prompt([{ name:'ok', type:'confirm', message:`Delete asset ${id}?`, default:false }]);
  if (!ok) return; await api.delete('/assets/'+id); console.log(chalk.green('Deleted'));
});

exports.search = handle(async (q) => {
  const { data } = await api.get('/assets', { params:{ q } });
  data.forEach(a => console.log(`${chalk.cyan(a.asset_tag)} ${a.asset_name}`));
});

exports.assign = handle(async (id) => {
  const { user_id } = await inquirer.prompt([{ name:'user_id', message:'Assign to user id:' }]);
  await api.post('/assignments', { asset_id:id, assigned_to:user_id }); console.log(chalk.green('Assigned'));
});
exports.transfer = handle(async (id) => {
  const { to } = await inquirer.prompt([{ name:'to', message:'Transfer to location id:' }]);
  await api.post('/movements', { asset_id:id, to_location:to }); console.log(chalk.green('Transferred'));
});
exports.ret = handle(async (id) => { await api.put('/assets/'+id, { status:'active', assigned_to:null }); console.log(chalk.green('Returned')); });
