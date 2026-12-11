const path = require('path');
require('dotenv').config({ path: process.env.DOTENV_CONFIG_PATH || path.resolve(__dirname, '../../.env') });

// Vercel sets VERCEL_ENV to 'production' on the live deployment (and
// 'preview'/'development' otherwise); NODE_ENV covers non-Vercel hosting.
const isProduction = process.env.VERCEL_ENV === 'production' || process.env.NODE_ENV === 'production';

const env = {
  isProduction,
  port: parseInt(process.env.PORT || '8080', 10),
  backendUrl: process.env.BACKEND_URL || (isProduction ? null : 'http://localhost:8080'),
  frontendUrl: process.env.FRONTEND_URL || (isProduction ? null : 'http://localhost:3000'),

  supabaseUrl: process.env.SUPABASE_URL,
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
  supabaseAnonKey: process.env.SUPABASE_ANON_KEY,

  examSupabaseUrl: process.env.EXAM_SUPABASE_URL,
  examSupabaseServiceRoleKey: process.env.EXAM_SUPABASE_SERVICE_ROLE_KEY,

  // ── AWS RDS PostgreSQL (Exam Results & Snapshots) ───────
  rdsHost: process.env.RDS_HOST,
  rdsPort: parseInt(process.env.RDS_PORT || '5432', 10),
  rdsUser: process.env.RDS_USER,
  rdsPassword: process.env.RDS_PASSWORD,
  rdsDatabase: process.env.RDS_DATABASE,

  // JWT signing keys must always come from the private environment.
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',

  easebuzz: {
    key: process.env.EASEBUZZ_KEY || '',
    salt: process.env.EASEBUZZ_SALT || '',
    env: process.env.EASEBUZZ_ENV || 'test',
    forceMock: process.env.EASEBUZZ_FORCE_MOCK === 'true',
    get configured() {
      return Boolean(this.key && this.salt) && !this.forceMock;
    },
    // Direct hosted-checkout endpoint (the client's Easebuzz account uses
    // the form-POST "secure" flow, same as their previous backend).
    get payUrl() {
      return this.env === 'prod'
        ? 'https://pay.easebuzz.in/pay/secure'
        : 'https://testpay.easebuzz.in/pay/secure';
    },
  },

  msg91: {
    authKey: process.env.MSG91_AUTH_KEY || '',
    templateId: process.env.MSG91_TEMPLATE_ID || '',
    senderId: process.env.MSG91_SENDER_ID || 'GIVELF',
    regSuccessTemplateId: process.env.MSG91_REG_SUCCESS_TEMPLATE_ID || '',
    resetTemplateId: process.env.MSG91_RESET_TEMPLATE_ID || '',
    forceMock: process.env.SMS_FORCE_MOCK === 'true',
    get configured() {
      return Boolean(this.authKey && this.templateId) && !this.forceMock;
    },
  },

  corsOrigins: (process.env.CORS_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean),

  adminSeed: { email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD },

  // Explicit opt-in required to run payments/SMS in mock mode on the live
  // deployment - without this, a missing/misconfigured gateway key used to
  // silently fall back to trusting whatever the client sent (fake OTPs,
  // unverified "payment successful" callbacks) instead of failing loudly.
  allowMockPayments: process.env.ALLOW_MOCK_PAYMENTS === 'true',
  allowMockSms: process.env.ALLOW_MOCK_SMS === 'true',
};

const allowedCorsOrigins = [...new Set([env.frontendUrl, ...env.corsOrigins].filter(Boolean))];
env.allowedCorsOrigins = allowedCorsOrigins;
const missing = [];
if (!env.supabaseUrl) missing.push('SUPABASE_URL');
if (!env.supabaseServiceRoleKey) missing.push('SUPABASE_SERVICE_ROLE_KEY');
if (!env.jwtSecret) missing.push('JWT_SECRET');
if (!env.adminSeed.email) missing.push('ADMIN_EMAIL');
if (!env.adminSeed.password) missing.push('ADMIN_PASSWORD');

if (isProduction) {
  if (!env.frontendUrl) missing.push('FRONTEND_URL');
  if (!env.backendUrl) missing.push('BACKEND_URL');
  if (!allowedCorsOrigins.length) missing.push('CORS_ORIGINS or FRONTEND_URL');
  if (!env.examSupabaseUrl) missing.push('EXAM_SUPABASE_URL');
  if (!env.examSupabaseServiceRoleKey) missing.push('EXAM_SUPABASE_SERVICE_ROLE_KEY');
  if (!env.rdsHost) missing.push('RDS_HOST');
  if (!env.rdsUser) missing.push('RDS_USER');
  if (!env.rdsPassword) missing.push('RDS_PASSWORD');
  if (!env.rdsDatabase) missing.push('RDS_DATABASE');
  if (!env.easebuzz.configured && !env.allowMockPayments) missing.push('EASEBUZZ_KEY/SALT (or ALLOW_MOCK_PAYMENTS=true)');
  if (!env.msg91.configured && !env.allowMockSms) missing.push('MSG91_AUTH_KEY/TEMPLATE_ID (or ALLOW_MOCK_SMS=true)');
}
if (missing.length) {
  throw new Error(`Missing required backend configuration: ${missing.join(', ')}`);
}
if (Buffer.byteLength(env.jwtSecret, 'utf8') < 32) {
  throw new Error('JWT_SECRET must be at least 32 bytes.');
}

for (const origin of allowedCorsOrigins) {
  if (origin === 'capacitor://localhost') continue;
  let parsedOrigin;
  try {
    parsedOrigin = new URL(origin);
  } catch {
    throw new Error('CORS origins must be valid absolute origins.');
  }
  if (origin === '*' || parsedOrigin.origin !== origin) {
    throw new Error('CORS origins must not contain wildcards or paths.');
  }
  if (isProduction && parsedOrigin.protocol !== 'https:') {
    throw new Error('Production CORS origins must use HTTPS.');
  }
}
if (isProduction) {
  for (const url of [env.supabaseUrl, env.examSupabaseUrl]) {
    let parsedUrl;
    try {
      parsedUrl = new URL(url);
    } catch {
      throw new Error('Production database service URLs must be valid HTTPS origins.');
    }
    if (parsedUrl.protocol !== 'https:' || parsedUrl.origin !== url) {
      throw new Error('Production database service URLs must be valid HTTPS origins.');
    }
  }
  for (const url of [env.frontendUrl, env.backendUrl]) {
    let parsedUrl;
    try {
      parsedUrl = new URL(url);
    } catch {
      throw new Error('Production frontend and backend URLs must be valid HTTPS origins.');
    }
    if (parsedUrl.protocol !== 'https:' || parsedUrl.origin !== url) {
      throw new Error('Production frontend and backend URLs must be valid HTTPS origins.');
    }
  }
}

module.exports = env;
