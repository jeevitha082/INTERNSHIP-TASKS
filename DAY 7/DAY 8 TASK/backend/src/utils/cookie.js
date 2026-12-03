import { config } from '../config/env.js'

export const AUTH_COOKIE = 'auth_token'

function authCookieOptions() {
  return {
    httpOnly: true,
    secure: config.cookieSecure,
    sameSite: 'lax',
    path: '/',
  }
}

export function setAuthCookie(res, token) {
  res.cookie(AUTH_COOKIE, token, authCookieOptions())
}

export function clearAuthCookie(res) {
  res.clearCookie(AUTH_COOKIE, authCookieOptions())
}
