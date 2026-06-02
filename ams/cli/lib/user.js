const chalk = require('chalk');
const inquirer = require('inquirer');
const api = require('./api');
const handle = fn => async (...a) => { try { await fn(...a); } catch (e) { console.error(chalk.red('Error:'), e.response?.data?.message || e.message); } };
exports.create = handle(async () => {
  const ans = await inquirer.prompt([
    { name:'full_name', message:'Full name:' },
    { name:'email', message:'Email:' },
    { name:'password', message:'Password:', type:'password' },
    { name:'role', type:'list', choices:['super_admin','admin','inventory_manager','department_manager','employee','auditor'] }
  ]);
  await api.post('/auth/register', ans); console.log(chalk.green('User created'));
});
exports.list = handle(async () => {
  const { data } = await api.get('/users');
  data.forEach(u => console.log(`${u.id}\t${u.email}\t${chalk.yellow(u.role)}\t${u.status}`));
});
