import axios from "axios";
import { Capacitor } from '@capacitor/core';
import { devLog, devError } from '../utils/logger';
import { clearStudentNativeSession } from '../utils/nativeSession';

// ===============================
// Backend API URL
// ===============================
const isLocalHostname = (hostname) =>
  hostname === "localhost" ||
  hostname === "127.0.0.1" ||
  hostname.startsWith("192.168.") ||
  hostname.startsWith("10.") ||
  hostname.startsWith("172.") ||
  hostname === "0.0.0.0";

// Inside the packaged Android/iOS app, Capacitor serves the bundle from
// https://localhost — there is no real origin that maps to the live
// domain, so window.location.origin can never be used there (unlike on
// the actual deployed website, where frontend and backend share one
// origin). Without this check, the native app happened to still resolve
// correctly today only because Capacitor's hostname also happens to be
// "localhost", which isLocalHostname() below was written to mean "local
// dev machine" — an accidental, fragile overlap. Checking
// Capacitor.isNativePlatform() first makes the native path explicit
// instead of relying on that coincidence; the resolved value is
// unchanged (still REACT_APP_API_URL / REACT_APP_FRONTEND_URL baked in
// at build time from frontend/.env.production). No effect on the
// website: isNativePlatform() is always false in a browser.
const isNative = () => Capacitor.isNativePlatform();

export const getBaseUrl = () => {
  const hostname = window.location.hostname;
  const configuredApiUrl = process.env.REACT_APP_API_URL;

  if (isNative()) {
    if (process.env.NODE_ENV === 'production' && (!configuredApiUrl || !/^https:\/\//i.test(configuredApiUrl))) {
      throw new Error('A production HTTPS REACT_APP_API_URL is required for the native app.');
    }
    return configuredApiUrl || "http://localhost:8080/api";
  }

  // Local browser development uses the configured backend or local fallback.
  if (isLocalHostname(hostname)) {
    return configuredApiUrl || "http://localhost:8080/api";
  }

  // Any deployed domain (vercel.app preview or the custom domain):
  // the backend is served from the SAME origin under /api.
  return `${window.location.origin}/api`;
};

// ===============================
// ✅ FIXED: Frontend URL - For user-facing pages
// ===============================
export const getFrontendUrl = () => {
  if (isNative() || isLocalHostname(window.location.hostname)) {
    return process.env.REACT_APP_FRONTEND_URL || "http://localhost:3000";
  }
  // Any deployed domain: the site itself is the frontend origin.
  return window.location.origin;
};

// ===============================
// Get Current URL with Path
// ===============================
export const getCurrentUrl = () => {
  return window.location.href;
};

// ===============================
// Get Payment Return URL
// ===============================
export const getPaymentReturnUrl = () => {
  const frontendUrl = getFrontendUrl();
  return `${frontendUrl}/payment-response`;
};

// ===============================
// Get Payment Success URL
// ===============================
export const getPaymentSuccessUrl = () => {
  const frontendUrl = getFrontendUrl();
  return `${frontendUrl}/payment-success`;
};

// ===============================
// Get Payment Failure URL
// ===============================
export const getPaymentFailureUrl = () => {
  const frontendUrl = getFrontendUrl();
  return `${frontendUrl}/payment-failure`;
};

export const getApiErrorMessage = (error, fallback = 'Request failed. Please try again.') => {
  if (!error) return fallback;
  if (error.code === 'ECONNABORTED' || /timeout/i.test(error.message || '')) {
    return 'Request timed out. Please check your connection and try again.';
  }
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return 'No internet connection. Please check your network and try again.';
  }
  if (error.response) {
    const serverMsg = error.response.data?.message;
    if (error.response.status === 429) {
      return serverMsg || 'Too many requests. Please wait a few minutes and try again.';
    }
    if (error.response.status >= 500) {
      return serverMsg || 'Server is temporarily unavailable. Please try again shortly.';
    }
    return serverMsg || `${fallback} (${error.response.status})`;
  }
  if (error.request) {
    return 'Unable to reach the server. Please check your internet connection.';
  }
  return error.message || fallback;
};

// ===============================
// Axios Instance (For API calls)
// ===============================
const axiosInstance = axios.create({
  baseURL: getBaseUrl(),  // ✅ Returns "https://givelaurelsfoundation.com/api"
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  withCredentials: false,
});

// Log configuration for debugging
devLog('🚀 API BaseURL:', axiosInstance.defaults.baseURL);
devLog('🌐 Frontend URL:', getFrontendUrl());
devLog('📌 Payment Return URL:', getPaymentReturnUrl());
devLog('📌 Payment Success URL:', getPaymentSuccessUrl());
devLog('📌 Payment Failure URL:', getPaymentFailureUrl());

// ===============================
// Request Interceptor
// ===============================
axiosInstance.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem("authToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    devLog(
      `📤 ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`
    );

    return config;
  },
  (error) => Promise.reject(error)
);

// ===============================
// Response Interceptor
// ===============================
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const requestUrl = error.config?.url || '';
    const isAuthenticationRequest = /\/(?:auth\/login|otp\/|auth\/forgot-password\/)/.test(requestUrl);
    if (
      error.response?.status === 401 &&
      sessionStorage.getItem('authToken') &&
      !isAuthenticationRequest
    ) {
      sessionStorage.clear();
      clearStudentNativeSession();
      if (window.location.pathname !== '/login') window.location.assign('/login');
    }

    // 404s are expected states in this app ("not registered yet",
    // "no payment yet") — don't spam the console with them.
    if (error.response?.status !== 404) {
      devError('❌ Response Error:', error.response?.status, error.response?.data?.message || error.message);
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;