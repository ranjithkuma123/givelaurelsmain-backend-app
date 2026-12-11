const { Pool } = require('pg');
const env = require('./env');

let pool = null;

function getRdsPool() {
  if (!pool) {
    const missing = [
      ['RDS_HOST', env.rdsHost],
      ['RDS_USER', env.rdsUser],
      ['RDS_PASSWORD', env.rdsPassword],
      ['RDS_DATABASE', env.rdsDatabase],
    ].filter(([, value]) => !value).map(([name]) => name);
    if (missing.length) {
      throw new Error(`Missing required database configuration: ${missing.join(', ')}`);
    }
    pool = new Pool({
      host: env.rdsHost,
      port: env.rdsPort,
      user: env.rdsUser,
      password: env.rdsPassword,
      database: env.rdsDatabase,
      ssl: { rejectUnauthorized: true },
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 5000,
    });

    pool.on('error', (err) => {
      console.error('[RDS Pool Error]:', err.message);
    });
  }
  return pool;
}

module.exports = {
  getRdsPool,
  query: (text, params) => getRdsPool().query(text, params),
};
