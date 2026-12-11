import React, { useCallback, useEffect, useState, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import GtstLanding from './pages/GtstLanding';
import Home from './pages/Home';
import About from './pages/About';
import ProgramsPage from './pages/ProgramsPage';
import TeacherAcademyPage from './pages/TeacherAcademyPage';
import ScienceProjectPage from './pages/ScienceProjectPage';
import EventsPage from './pages/EventsPage';
import UpdatesPage from './pages/UpdatesPage';
import ImpactPage from './pages/ImpactPage';
import MorePage from './pages/MorePage';
import Eligibility from './pages/Eligibility';
import ExamDetails from './pages/ExamDetails';
import PaymentSuccess from './pages/PaymentSuccess';
import PaymentFailure from './pages/PaymentFailure';
import PaymentCallback from './pages/PaymentCallback';
import HallTicketLogin from './pages/HallTicketLogin';
import HallTicketDownload from './pages/HallTicketDownload';
import StudentLogin from './pages/StudentLogin';
import ExamDashboard from './pages/ExamDashboard';
import Navbar from './components/Navbar';
import MobileBottomNav from './components/MobileBottomNav';
import MobileAppHeader from './components/MobileAppHeader';
import MobileWelcomeScreen from './components/MobileWelcomeScreen';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import StudentDashboard from './pages/student/StudentDashboard';
import PaymentResponseHandler from './pages/PaymentResponseHandler';
import RefundPolicy from './pages/RefundPolicy';
import PrivacyPolicy from './pages/PrivacyPolicy';
import ReturnPolicy from './pages/ReturnPolicy';
import ContactUs from './pages/ContactUs';
import StudyMaterials from './pages/StudyMaterials';
import TermsConditions from './pages/TermsConditions';
import ScrollToTop from './components/ScrollToTop';
import ScrollExperience from './components/ScrollExperience';
import { Helmet } from 'react-helmet-async';
import BdmLogin from './bdm/BdmLogin';
import BdmLayout from './bdm/BdmLayout';
import BdmDashboard from './bdm/pages/BdmDashboard';
import BdmRegisterStudent from './bdm/pages/BdmRegisterStudent';
import BdmRegistrations from './bdm/pages/BdmRegistrations';
import BdmSuccess from './bdm/pages/BdmSuccess';
import ComingSoon from './pages/ComingSoon';
import { Capacitor } from '@capacitor/core';
import { App as CapacitorApp } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import { initNativeSessionBridge } from './utils/nativeSession';
import './App.css';
import './styles/scrollAnimations.css';

const AdminLogin = lazy(() => import('./admin/AdminLogin'));
const AdminLayout = lazy(() => import('./admin/AdminLayout'));
const AdminOverview = lazy(() => import('./admin/pages/AdminOverview'));
const AdminRegistrations = lazy(() => import('./admin/pages/AdminRegistrations'));
const AdminPayments = lazy(() => import('./admin/pages/AdminPayments'));
const AdminHallTickets = lazy(() => import('./admin/pages/AdminHallTickets'));
const AdminMaterials = lazy(() => import('./admin/pages/AdminMaterials'));
const AdminMessages = lazy(() => import('./admin/pages/AdminMessages'));
const AdminSettings = lazy(() => import('./admin/pages/AdminSettings'));
const AdminBdms = lazy(() => import('./admin/pages/AdminBdms'));

// ============================================
// PROTECTED ROUTE COMPONENT
// ============================================
const ProtectedRoute = ({ children }) => {
  const isDirectResultView = typeof window !== 'undefined' && (
    window.location.hash.includes('examresult') ||
    window.location.hash.includes('result') ||
    new URLSearchParams(window.location.search).has('registrationId') ||
    new URLSearchParams(window.location.search).has('regId')
  );

  const isLoggedIn = sessionStorage.getItem('studentLoggedIn') === 'true' || isDirectResultView;
  const aadhaarNumber = sessionStorage.getItem('aadhaarNumber') || (isDirectResultView ? '999999999999' : null);
 
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }
 
  if (!aadhaarNumber) {
    return <Navigate to="/signup" replace />;
  }
 
  return children;
};

// ============================================
// PUBLIC ROUTE (Redirects to dashboard if already logged in)
// ============================================
const PublicRoute = ({ children }) => {
  const isLoggedIn = sessionStorage.getItem('studentLoggedIn') === 'true';

  if (isLoggedIn) {
    return <Navigate to="/student/dashboard" replace />;
  }

  return children;
};

// ============================================
// REGISTER ROUTE — every "Register Now" link on the public site (navbar,
// home, about, eligibility, exam details) points at /register. The
// registration form itself only ever lives inside the student dashboard
// now (StudentDashboard's "register" tab) so a logged-in visitor with an
// in-progress application stays inside the dashboard shell instead of
// landing on the bare marketing-page version with no way back. A session
// that's actually gone (not just "hasn't paid yet") goes to /login instead
// of silently showing an empty form.
// ============================================
const RegisterRoute = () => {
  const isLoggedIn = sessionStorage.getItem('studentLoggedIn') === 'true';
  return <Navigate to={isLoggedIn ? '/student/dashboard' : '/login'} replace />;
};

// ============================================
// APP COMPONENT
// ============================================
function App() {
  // Computed once — platform doesn't change during a running session.
  const isNative = Capacitor.isNativePlatform();
  const [showWelcomeScreen, setShowWelcomeScreen] = useState(() => (
    typeof window !== 'undefined'
    && window.location.pathname === '/'
    && isNative
  ));
  const continueToHome = useCallback(() => setShowWelcomeScreen(false), []);

  const featureFlags = {
    // Both re-enabled as part of the SEO pass — these are fully-built,
    // content-rich pages (exam pattern/syllabus/schedule, eligibility FAQ)
    // that were sitting behind a flag showing a bare "Coming Soon"
    // placeholder to every visitor and every crawler. They directly cover
    // 2 of the requested SEO pages ("GTST+ Scholarship Exam", eligibility
    // FAQs) and were the only realistic way to deliver that content without
    // duplicating it onto a new page.
    eligibility: true,
    examDetails: true,
    hallticketLogin: false,
    hallticketDownload: false,
    studentLogin: false,
    studentDashboard: true,
    admin: !isNative,
  };

  useEffect(() => {
    const checkSession = () => {
      const isLoggedIn = sessionStorage.getItem('studentLoggedIn');
      const aadhaarNumber = sessionStorage.getItem('aadhaarNumber');
     
      if (isLoggedIn === 'true' && !aadhaarNumber) {
        sessionStorage.removeItem('studentLoggedIn');
        sessionStorage.removeItem('studentName');
        sessionStorage.removeItem('hallTicketNumber');
        sessionStorage.removeItem('registrationId');
        sessionStorage.removeItem('studentMobile');
      }
    };
   
    checkSession();
  }, []);

  // Native-only (no-op on web, see Capacitor.isNativePlatform() below).
  // Keeps the exact website UI intact while preserving durable session state,
  // status-bar safe-area styling, and Android hardware back navigation.
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    document.body.classList.add('glf-native-app');
    initNativeSessionBridge();

    StatusBar.setOverlaysWebView({ overlay: false }).catch(() => {});
    StatusBar.setBackgroundColor({ color: '#ffffff' }).catch(() => {});
    StatusBar.setStyle({ style: Style.Light }).catch(() => {});

    let listenerHandle;
    CapacitorApp.addListener('backButton', ({ canGoBack }) => {
      if (canGoBack) {
        window.history.back();
      } else if (window.location.pathname !== '/') {
        window.location.assign('/');
      } else if (window.confirm('Exit Give Laurels Foundation app?')) {
        CapacitorApp.exitApp();
      }
    }).then((handle) => { listenerHandle = handle; });

    return () => {
      document.body.classList.remove('glf-native-app');
      listenerHandle?.remove();
    };
  }, []);

  return (
    <Router>
      <ScrollToTop />
      {!isNative && <ScrollExperience />}
      {isNative && <MobileAppHeader welcomeScreen={showWelcomeScreen} />}
      <Routes>
        {/* ===== HOME ROUTE - Uses Navbar and Home ===== */}
        <Route path="/" element={
          <>
            <Navbar />
            <Home hideMissionVision hideAccreditationsAndSponsorship />
            <Footer />
            <ChatBot />
          </>
        } />

        {/* ===== GTST ROUTE ===== */}
        <Route path="/gtst" element={
          <>
            <Navbar />
            <GtstLanding homeMode />
            <Footer />
            <ChatBot />
          </>
        } />
       
        {/* ===== OTHER PUBLIC ROUTES ===== */}
        <Route path="/about" element={
          <>
            <Navbar />
            <About />
            <Footer />
            <ChatBot />
          </>
        } />

        <Route path="/programs" element={
          <>
            <Navbar />
            <ProgramsPage />
            <Footer />
            <ChatBot />
          </>
        } />

        <Route path="/events" element={
          <>
            <Navbar />
            <EventsPage />
            <Footer />
            <ChatBot />
          </>
        } />

        <Route path="/updates" element={
          <>
            <Navbar />
            <UpdatesPage />
            <Footer />
            <ChatBot />
          </>
        } />

        <Route path="/teacher-academy" element={
          <>
            <Navbar />
            <TeacherAcademyPage />
            <Footer />
            <ChatBot />
          </>
        } />

        <Route path="/science-project-program" element={
          <>
            <Navbar />
            <ScienceProjectPage />
            <Footer />
            <ChatBot />
          </>
        } />

        <Route path="/impact" element={
          <>
            <Navbar />
            <ImpactPage />
            <Footer />
            <ChatBot />
          </>
        } />

        <Route path="/more" element={
          <>
            <Navbar />
            <MorePage />
            <Footer />
            <ChatBot />
          </>
        } />
       
        {/* ===== ELIGIBILITY ROUTE ===== */}
        <Route path="/eligibility" element={featureFlags.eligibility ? (
          <>
            <Navbar />
            <Eligibility />
            <Footer />
            <ChatBot />
          </>
        ) : <ComingSoon />} />
       
        {/* ===== EXAM DETAILS ROUTE ===== */}
        <Route path="/exam-details" element={featureFlags.examDetails ? (
          <>
            <Navbar />
            <ExamDetails />
            <Footer />
            <ChatBot />
          </>
        ) : <ComingSoon />} />
       
        {/* ===== REGISTER ROUTE — redirects into the dashboard or to login,
             see RegisterRoute above ===== */}
        <Route path="/register" element={<RegisterRoute />} />
       
        {/* ===== LOGIN ROUTE ===== */}
        <Route path="/login" element={
          <PublicRoute>
            <>
              <Navbar />
              <LoginPage />
              <Footer />
              <ChatBot />
            </>
          </PublicRoute>
        } />

        {/* ===== SIGNUP ROUTE ===== */}
        <Route path="/signup" element={
          <PublicRoute>
            <>
              <Navbar />
              <SignUpPage />
              <Footer />
              <ChatBot />
            </>
          </PublicRoute>
        } />
       
        {/* ===== LEGAL PAGES ===== */}
        <Route path="/refund-policy" element={
          <>
            <Navbar />
            <RefundPolicy />
            <Footer />
            <ChatBot />
          </>
        } />
       
        <Route path="/return-policy" element={
          <>
            <Navbar />
            <ReturnPolicy />
            <Footer />
            <ChatBot />
          </>
        } />
       
        <Route path="/privacy-policy" element={
          <>
            <Navbar />
            <PrivacyPolicy />
            <Footer />
            <ChatBot />
          </>
        } />
       
        <Route path="/terms-and-conditions" element={
          <>
            <Navbar />
            <TermsConditions />
            <Footer />
            <ChatBot />
          </>
        } />
       
        <Route path="/contact-us" element={
          <>
            <Navbar />
            <ContactUs />
            <Footer />
            <ChatBot />
          </>
        } />

        {/* ===== STUDY MATERIALS — public, backed by the existing GET
             /api/materials endpoint (no auth) ===== */}
        <Route path="/study-materials" element={
          <>
            <Navbar />
            <StudyMaterials />
            <Footer />
            <ChatBot />
          </>
        } />

        {/* ===== PAYMENT ROUTES - NO NAVBAR ===== */}
        {/* Easebuzz payment response handler */}
        <Route path="/payment-response" element={<PaymentResponseHandler />} />

        {/* ✅ FIXED: Payment success and failure pages */}
        <Route path="/payment-success" element={<PaymentSuccess />} />
        <Route path="/payment-failure" element={<PaymentFailure />} />
       
        {/* ✅ FIXED: Payment callback (if needed) */}
        <Route path="/payment-callback" element={<PaymentCallback />} />

        {/* ===== HALL TICKET ROUTES ===== */}
        <Route path="/hallticket/login" element={featureFlags.hallticketLogin ? <HallTicketLogin /> : <ComingSoon />} />
        <Route path="/hallticket/download" element={featureFlags.hallticketDownload ? <HallTicketDownload /> : <ComingSoon />} />

        {/* ===== EXAM ROUTES ===== */}
        <Route path="/student-login" element={featureFlags.studentLogin ? <StudentLogin /> : <ComingSoon />} />
        <Route path="/exam-dashboard" element={<ExamDashboard />} />

        {/* ===== ✅ FIXED: PROTECTED STUDENT ROUTES ===== */}
        <Route path="/student/dashboard" element={
          featureFlags.studentDashboard ? (
            <ProtectedRoute>
              <StudentDashboard />
            </ProtectedRoute>
          ) : (
            <ComingSoon />
          )
        } />

        <Route path="/student/dashboard/*" element={
          featureFlags.studentDashboard ? (
            <ProtectedRoute>
              <StudentDashboard />
            </ProtectedRoute>
          ) : (
            <ComingSoon />
          )
        } />

        {/* ===== ADMIN DASHBOARD (Web only; excluded from native mobile app) ===== */}
        <Route path="/admin/login" element={
          isNative ? <Navigate to="/" replace /> : (
            featureFlags.admin ? (
              <Suspense fallback={<div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading...</div>}>
                <AdminLogin />
              </Suspense>
            ) : <ComingSoon />
          )
        } />
        <Route path="/admin/*" element={
          isNative ? <Navigate to="/" replace /> : (
            featureFlags.admin ? (
              <Suspense fallback={<div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading...</div>}>
                <AdminLayout />
              </Suspense>
            ) : <ComingSoon />
          )
        }>
          {!isNative && featureFlags.admin && (
            <>
              <Route index element={<AdminOverview />} />
              <Route path="registrations" element={<AdminRegistrations />} />
              <Route path="payments" element={<AdminPayments />} />
              <Route path="hall-tickets" element={<AdminHallTickets />} />
              <Route path="materials" element={<AdminMaterials />} />
              <Route path="messages" element={<AdminMessages />} />
              <Route path="settings" element={<AdminSettings />} />
              <Route path="bdms" element={<AdminBdms />} />
            </>
          )}
        </Route>

        {/* ===== BDM PORTAL ===== */}
        <Route path="/bdm/login" element={<BdmLogin />} />
        <Route path="/bdm" element={<BdmLayout />}>
          <Route index element={<Navigate to="/bdm/dashboard" replace />} />
          <Route path="dashboard" element={<BdmDashboard />} />
          <Route path="register-student" element={<BdmRegisterStudent />} />
          <Route path="registrations" element={<BdmRegistrations />} />
          <Route path="registration-success" element={<BdmSuccess />} />
        </Route>

        {/* ===== 404 - CATCH ALL =====
             This is a client-side-only 404 (react-scripts/Vercel's SPA
             fallback serves index.html with a real HTTP 200 for any
             unmatched path - there's no server route table to hook a true
             404 status into without a much bigger infra change). noindex
             is the standard mitigation: it stops this soft-404 content
             from ever being indexed even though Googlebot technically gets
             a 200 when it renders the JS. ===== */}
        <Route path="*" element={
          <>
            <Helmet>
              <title>Page Not Found | Give Laurels Foundation of India</title>
              <meta name="robots" content="noindex, nofollow" />
            </Helmet>
            <Navbar />
            <div style={{
              minHeight: '60vh',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '40px 20px',
              textAlign: 'center'
            }}>
              <h1 style={{ fontSize: '72px', color: '#1a237e', margin: 0 }}>404</h1>
              <h2 style={{ color: '#333', marginTop: '10px' }}>Page Not Found</h2>
              <p style={{ color: '#666', maxWidth: '400px' }}>
                The page you are looking for might have been removed, had its name changed,
                or is temporarily unavailable.
              </p>
              <a href="/" style={{
                marginTop: '20px',
                padding: '12px 35px',
                background: 'linear-gradient(135deg, #1a237e, #283593)',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '30px',
                fontWeight: '600',
                transition: 'transform 0.3s ease'
              }}
              onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
              onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}>
                Go Home
              </a>
            </div>
            <Footer />
            <ChatBot />
          </>
        } />
      </Routes>
      <MobileBottomNav />
      {showWelcomeScreen && <MobileWelcomeScreen onContinue={continueToHome} />}
    </Router>
  );
}

export default App;