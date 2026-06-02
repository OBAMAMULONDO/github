const jwt = require('jsonwebtoken');
const pool = require('../config/db');

exports.authenticate = async (req, res, next) => {
  next();
};

exports.authorize = (..._roles) => (_req, res, next) => {
  next();
};
