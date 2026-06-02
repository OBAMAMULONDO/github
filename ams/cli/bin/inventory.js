#!/usr/bin/env node
const { program } = require('commander');
const chalk = require('chalk');
const pkg = require('../package.json');
const asset = require('../lib/asset');
const barcode = require('../lib/barcode');
const report = require('../lib/report');
const user = require('../lib/user');

program.name('inventory').version(pkg.version).description(chalk.bold.cyan('Asset Inventory CLI'));

const a = program.command('asset').description('Asset operations');
a.command('list').action(asset.list);
a.command('create').action(asset.create);
a.command('update <id>').action(asset.update);
a.command('delete <id>').action(asset.remove);
a.command('search <query>').action(asset.search);
a.command('assign <id>').action(asset.assign);
a.command('transfer <id>').action(asset.transfer);
a.command('return <id>').action(asset.ret);

const b = program.command('barcode').description('Barcode operations');
b.command('generate <code>').action(barcode.generate);
b.command('print <code>').action(barcode.print);
b.command('scan <code>').action(barcode.scan);

const r = program.command('report').description('Reports');
r.command('generate').action(report.generate);
r.command('export <format>').action(report.exp);

const u = program.command('user').description('Users');
u.command('create').action(user.create);
u.command('list').action(user.list);

program.parseAsync(process.argv);
