const app = require('./app');
const env = require('./config/env');
const { ensureSeedAdmin } = require('./routes/admin.routes');

process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err?.name || 'Error');
});
process.on('unhandledRejection', () => {
  console.error('[UNHANDLED REJECTION]');
});

async function start() {
  try {
    await ensureSeedAdmin();
  } catch {
    console.error('[startup] Admin seed check failed; server not started.');
    process.exitCode = 1;
    return;
  }

  app.listen(env.port, () => {
    console.log(`\n🚀 GiveLaurels backend running on ${env.backendUrl} (port ${env.port})`);
    console.log(`   Payment gateway : ${env.easebuzz.configured ? 'Easebuzz (' + env.easebuzz.env + ')' : 'MOCK'}`);
    console.log(`   SMS provider    : ${env.msg91.configured ? 'MSG91' : 'MOCK'}\n`);
  });
}

start();
