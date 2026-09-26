import { cookies } from "next/headers";
import type { NextResponse } from "next/server";

import {
  AUTH_COOKIE_NAME,
  COOKIE_MAX_AGE_SECONDS,
  COOKIE_VALUE_PREFIX,
  createAuthCookieValue,
  isAuthCookieValueValid,
} from "./auth-shared";

export {
  AUTH_COOKIE_NAME,
  COOKIE_MAX_AGE_SECONDS,
  COOKIE_VALUE_PREFIX,
  createAuthCookieValue,
  isAuthCookieValueValid,
} from "./auth-shared";

/**
 * Reads PRIVATE_SITE_PASSWORD lazily, inside the request handler.
 *
 * It is intentionally NOT exported as a module-level constant: a module-level
 * `process.env` read that is re-exported would get pulled into the client
 * bundle the moment any client component imported this file. Reading it inside
 * the function keeps the secret server-only by construction.
 */
export function getExpectedPassword(): string | undefined {
  return process.env.PRIVATE_SITE_PASSWORD;
}

export function getAuthCookieSetOptions(isSecure = process.env.NODE_ENV === "production") {
  return {
    name: AUTH_COOKIE_NAME,
    value: createAuthCookieValue(),
    httpOnly: true,
    secure: isSecure,
    sameSite: "lax" as const,
    path: "/",
    maxAge: COOKIE_MAX_AGE_SECONDS,
    priority: "high" as const,
  };
}

/** Server-component guard used to protect `/our-story`. */
export async function verifyAuthCookie(): Promise<boolean> {
  try {
    const store = await cookies();
    return isAuthCookieValueValid(store.get(AUTH_COOKIE_NAME)?.value);
  } catch {
    return false;
  }
}

export function withAuthCookie(response: NextResponse): NextResponse {
  const { name, value, httpOnly, secure, sameSite, path, maxAge, priority } =
    getAuthCookieSetOptions();
  response.cookies.set(name, value, {
    httpOnly,
    secure,
    sameSite,
    path,
    maxAge,
    priority,
  });
  return response;
}

export function clearAuthCookie(response: NextResponse): NextResponse {
  response.cookies.set({
    name: AUTH_COOKIE_NAME,
    value: "",
    path: "/",
    maxAge: 0,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });
  return response;
}
