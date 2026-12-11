const { createClient } = require('@supabase/supabase-js');
const env = require('./env');

let client = null;

function getExamSupabaseClient() {
  if (client) return client;
  if (!env.examSupabaseUrl || !env.examSupabaseServiceRoleKey) {
    throw new Error('Exam results database is not configured.');
  }
  client = createClient(env.examSupabaseUrl, env.examSupabaseServiceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return client;
}

module.exports = new Proxy({}, {
  get(_target, prop) {
    const c = getExamSupabaseClient();
    const value = c[prop];
    return typeof value === 'function' ? value.bind(c) : value;
  },
});