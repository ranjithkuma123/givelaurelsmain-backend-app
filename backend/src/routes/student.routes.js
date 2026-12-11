const router = require('express').Router();
const rateLimit = require('express-rate-limit');
const { supabase, BUCKETS, resolveMediaUrl } = require('../config/supabase');
const { ok, fail } = require('../utils/respond');
const { findByRegistrationId, withResolvedMedia } = require('../services/registrationService');
const { mapRegistration, normalizeDob } = require('../utils/normalize');
const { requireStudent, requireAdmin } = require('../middleware/auth');

const HALL_TICKET_RELEASE_KEY = 'hall_ticket_release';
const studentLoginLimiter = rateLimit({
  standardHeaders: true,
  legacyHeaders: false,
  validate: { trustProxy: false },
  windowMs: 15 * 60 * 1000,
  limit: 8,
  message: { success: false, message: 'Too many attempts. Please try again later.', data: null },
});

// POST /api/student/login  { registrationId, dob }  (exam-system login)
router.post('/login', studentLoginLimiter, async (req, res, next) => {
  try {
    const registrationId = String(req.body.registrationId || '').trim().toUpperCase();
    const dob = normalizeDob(req.body.dob);
    if (!registrationId || !dob) return fail(res, 'Registration ID and date of birth are required', 400);

    const reg = await findByRegistrationId(registrationId);
    if (!reg) return fail(res, 'No registration found with this ID', 404);
    if (reg.dob !== dob) return fail(res, 'Date of birth does not match our records', 401);
    if (reg.payment_status !== 'SUCCESS') return fail(res, 'Registration is not complete (payment pending)', 403);

    return ok(res, await withResolvedMedia(mapRegistration(reg)), 'Login successful');
  } catch (e) { next(e); }
});

// GET /api/student/exam-link — lightweight endpoint for student dashboard to fetch configured exam portal URL
router.get('/exam-link', async (_req, res, next) => {
  try {
    const { data } = await supabase.from('settings').select('value').eq('key', HALL_TICKET_RELEASE_KEY).maybeSingle();
    const release = data?.value || {};
    return ok(res, {
      examUrl: release.examUrl || release.qrUrl || 'https://exam.givelaurelsfoundation.com',
      qrUrl: release.qrUrl || '',
      released: release.released === true,
    });
  } catch (e) { next(e); }
});

// GET /api/student/hall-ticket — only the authenticated student may access
// their own ticket, and only after an administrator releases it.
router.get('/hall-ticket', requireStudent, async (req, res, next) => {
  try {
    const [registrationResult, releaseResult, examResult] = await Promise.all([
      supabase.from('registrations').select('*').eq('registration_id', req.user.registrationId).maybeSingle(),
      supabase.from('settings').select('value').eq('key', HALL_TICKET_RELEASE_KEY).maybeSingle(),
      supabase.from('settings').select('value').eq('key', 'exam').maybeSingle(),
    ]);

    if (registrationResult.error) throw new Error(registrationResult.error.message);
    if (releaseResult.error) throw new Error(releaseResult.error.message);
    if (examResult.error) throw new Error(examResult.error.message);
    if (!registrationResult.data) return fail(res, 'Registration not found', 404);

    const release = releaseResult.data?.value;
    if (!release) throw new Error('Hall ticket release settings are missing; apply the latest database migration');
    if (release.released !== true || !release.qrUrl) {
      return ok(res, {
        released: false,
        examUrl: release.examUrl || release.qrUrl || 'https://exam.givelaurelsfoundation.com'
      }, 'Hall tickets have not been released');
    }

    const registration = registrationResult.data;
    if (registration.payment_status !== 'SUCCESS' || !registration.hall_ticket_number) {
      return fail(res, 'A completed paid registration is required to access the hall ticket', 403);
    }

    // Only what the printed ticket shows - never Aadhaar, address or
    // document URLs, since this payload ends up in downloads and printouts.
    const mapped = mapRegistration(registration);
    const ticket = {
      registrationId: mapped.registrationId,
      hallTicketNumber: mapped.hallTicketNumber,
      fullName: mapped.fullName,
      dateOfBirth: mapped.dateOfBirth,
      gender: mapped.gender,
      classLevel: mapped.classLevel,
      parentName: mapped.parentName,
      schoolName: mapped.schoolName,
      district: mapped.district,
      state: mapped.state,
      medium: mapped.medium,
      photoUrl: await resolveMediaUrl(BUCKETS.photos, mapped.photoUrl) || mapped.photoUrl || null,
    };
    return ok(res, {
      released: true,
      releasedAt: release.releasedAt || null,
      qrUrl: release.qrUrl,
      examUrl: release.examUrl || release.qrUrl || 'https://exam.givelaurelsfoundation.com',
      ticket,
      exam: examResult.data?.value || {},
    });
  } catch (e) { next(e); }
});

const { attachUser } = require('../middleware/auth');
const {
  getStudentAuthoritativeExamResult,
  getAllStudentsAuthoritativeResults,
} = require('../services/examResultsService');

// GET /api/student/exam-results — Authenticated student GTST exam result endpoint
// Enforces student ownership: an authenticated student can only retrieve their own result.
router.get('/exam-results', attachUser, async (req, res, next) => {
  try {
    if (!req.user || !['student', 'admin'].includes(req.user.role)) {
      return fail(res, 'Authentication required', 401);
    }

    let targetIdentifier = '';
    const aadhaarQuery = String(req.query.aadhaarNumber || req.query.aadhaar || req.query.aadhaarCard || '').trim();
    const registrationQuery = String(req.query.registrationId || '').trim().toUpperCase();

    if (req.user.role === 'student') {
      const ownRegistrationId = String(req.user.registrationId || '').trim().toUpperCase();
      const ownAadhaar = String(req.user.aadhaar || '').replace(/\D/g, '');
      if (!ownRegistrationId) return fail(res, 'Student authentication required', 401);
      if (registrationQuery && registrationQuery !== ownRegistrationId) {
        return fail(res, 'Access denied', 403);
      }
      if (aadhaarQuery && aadhaarQuery.replace(/\D/g, '') !== ownAadhaar) {
        return fail(res, 'Access denied', 403);
      }
      targetIdentifier = ownRegistrationId;
    } else {
      targetIdentifier = registrationQuery || aadhaarQuery;
    }

    if (!targetIdentifier) {
      return fail(res, 'Student Aadhaar Card Number or Registration ID is required to retrieve exam results.', 401);
    }

    const requestedExam = req.query.examType || req.query.exam || 'mock2';
    const data = await getStudentAuthoritativeExamResult(targetIdentifier, requestedExam);
    return ok(res, data, data.message || 'Result retrieved successfully');
  } catch (e) { next(e); }
});

// GET /api/student/all-results — returns all registered students merged with live GTST exam database attempts
router.get('/all-results', requireAdmin, async (_req, res, next) => {
  try {
    const data = await getAllStudentsAuthoritativeResults();
    return ok(res, data);
  } catch (e) { next(e); }
});

// GET /api/student/exam-result/:identifier — lookup candidate Mock-2 result by Aadhaar or Registration ID
router.get('/exam-result/:identifier', attachUser, async (req, res, next) => {
  try {
    const rawId = String(req.params.identifier || req.query.aadhaarNumber || req.query.aadhaar || '').trim();
    if (!rawId) return fail(res, 'Aadhaar Card Number or Registration ID is required', 400);
    if (!req.user || !['student', 'admin'].includes(req.user.role)) {
      return fail(res, 'Authentication required', 401);
    }
    if (req.user.role === 'student') {
      const normalizedId = rawId.toUpperCase();
      const ownRegistrationId = String(req.user.registrationId || '').trim().toUpperCase();
      const ownAadhaar = String(req.user.aadhaar || '').replace(/\D/g, '');
      if (!ownRegistrationId) return fail(res, 'Student authentication required', 401);
      if (normalizedId !== ownRegistrationId && normalizedId.replace(/\D/g, '') !== ownAadhaar) {
        return fail(res, 'Access denied', 403);
      }
    }

    const requestedExam = req.query.examType || req.query.exam || 'mock2';
    const authoritative = await getStudentAuthoritativeExamResult(rawId, requestedExam);
    return ok(res, authoritative);
  } catch (e) { next(e); }
});

module.exports = router;
