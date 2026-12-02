import crypto from 'crypto';
import { OWNER_SESSION_COOKIE } from './partner-engine/auth.js';

function timingSafeMatch(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function parseCookieHeader(cookieHeader, name) {
  if (!cookieHeader || typeof cookieHeader !== 'string') return null;
  const match = cookieHeader.match(new RegExp('(?:^|; )' + name.replace(/([.$?*|{}()[\]\\/+^])/g, '\\$1') + '=([^;]*)'));
  return match ? decodeURIComponent(match[1]) : null;
}

/**
 * Validates whether an incoming HTTP request is authorized as an Admin.
 * Checks for:
 * 1. Admin secret header (x-admin-key) or Bearer token (Authorization: Bearer <ADMIN_SECRET>)
 * 2. Active httpOnly session cookie with role === 'admin' | 'superadmin' | 'OWNER'
 * 
 * Returns { authorized: true } or { authorized: false, response: Response }
 */
export function validateAdminRequest(request) {
  // 1. Check for Admin Secret in headers
  const adminSecret = process.env.ADMIN_SECRET_KEY || process.env.ADMIN_KEY;
  const headerKey = request?.headers?.get ? request.headers.get('x-admin-key') : null;
  const authHeader = request?.headers?.get ? request.headers.get('authorization') : null;

  if (adminSecret) {
    if (headerKey && timingSafeMatch(headerKey, adminSecret)) {
      return { authorized: true };
    }
    if (authHeader && authHeader.startsWith('Bearer ') && timingSafeMatch(authHeader.slice(7), adminSecret)) {
      return { authorized: true };
    }
  }

  // 2. Check for authenticated admin session cookie
  try {
    let partnerVal = request?.cookies?.get ? request.cookies.get(OWNER_SESSION_COOKIE)?.value : null;
    let generalVal = request?.cookies?.get ? request.cookies.get('plumberindore_session')?.value : null;

    if (!partnerVal && !generalVal) {
      const rawCookie = request?.headers?.get ? request.headers.get('cookie') : null;
      if (rawCookie) {
        partnerVal = parseCookieHeader(rawCookie, OWNER_SESSION_COOKIE);
        generalVal = parseCookieHeader(rawCookie, 'plumberindore_session');
      }
    }

    if (partnerVal) {
      const decoded = JSON.parse(Buffer.from(partnerVal, 'base64').toString('utf-8'));
      if (decoded?.role === 'OWNER' || decoded?.role === 'ADMIN') {
        return { authorized: true, user: decoded };
      }
    }

    if (generalVal) {
      const session = JSON.parse(generalVal);
      if (session?.role === 'admin' || session?.role === 'superadmin' || session?.role === 'OWNER' || session?.role === 'ADMIN') {
        return { authorized: true, user: session };
      }
    }
  } catch (err) {
    // Malformed session cookie
  }

  // In development mode only, if no secret is configured, allow local inspection with a warning
  if (process.env.NODE_ENV === 'development' && !adminSecret) {
    return { authorized: true, devMode: true };
  }

  const errorBody = {
    success: false,
    error: 'Unauthorized: Admin authentication required to access this resource.'
  };

  return {
    authorized: false,
    response: typeof Response !== 'undefined' && Response.json
      ? Response.json(errorBody, { status: 401 })
      : { status: 401, json: async () => errorBody }
  };
}
