const logger = require('../utils/logger');
module.exports = (err, _req, res, _next) => {
  logger.error(err.message);
  res.status(err.status || 500).json({ message: err.message || 'Server error' });
};
