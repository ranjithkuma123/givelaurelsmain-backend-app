const { fail } = require('../utils/respond');

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  const route = req.route?.path ? `${req.baseUrl}${req.route.path}` : req.baseUrl || '<unmatched route>';
  console.error(`[error] ${req.method} ${route}: ${err.status || 500} ${err.name || 'Error'}`);
  if (res.headersSent) return;
  const status = err.status || 500;
  fail(res, err.expose ? err.message : 'Internal server error', status);
}

function notFound(_req, res) {
  fail(res, 'Route not found', 404);
}

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
    this.expose = true;
  }
}

module.exports = { errorHandler, notFound, HttpError };
