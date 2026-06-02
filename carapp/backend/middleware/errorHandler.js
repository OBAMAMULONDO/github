module.exports = (err, _req, res, _next) => {
  console.error(err);
  const status = err.status || (err.name === 'ValidationError' ? 400 : 500);
  res.status(status).json({
    message: err.message || 'Server Error',
    ...(err.details ? { details: err.details } : {}),
  });
};
