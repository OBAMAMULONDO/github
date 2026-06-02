const axios = require('axios');
const cfg = require('./config').load();
module.exports = axios.create({ baseURL: cfg.apiUrl, headers: cfg.token ? { Authorization: `Bearer ${cfg.token}` } : {} });
