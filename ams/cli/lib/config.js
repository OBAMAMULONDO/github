const fs = require('fs');
const path = require('path');
const os = require('os');
const CFG = path.join(os.homedir(), '.inventory-cli.json');
exports.load = () => fs.existsSync(CFG) ? JSON.parse(fs.readFileSync(CFG)) : { apiUrl: process.env.INVENTORY_API || 'http://localhost:4000/api', token: process.env.INVENTORY_TOKEN || '' };
exports.save = (c) => fs.writeFileSync(CFG, JSON.stringify(c, null, 2));
