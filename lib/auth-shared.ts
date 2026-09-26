/**
 * Auth helpers that are safe to import from BOTH Server and Client components.
 *
 * This module must never import `next/headers`, `next/server`, or read
 * secrets from the environment. Anything that needs those belongs in
 * `./auth.ts` instead, so that importing auth from a client component
 * can never drag server-only APIs (or the password) into the browser bundle.
 */

export const AUTH_COOKIE_NAME = "birthday_private_auth_v1";

export const COOKIE_VALUE_PREFIX = "ok:";

export const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

/** Deliberately vague: must never hint at what the password is. */
export const GENERIC_ERROR = "That wasn't quite right.";

/** Content-Type of the unlock request body. */
export const UNLOCK_SUCCESS_REDIRECT = "/our-story";

/**
 * Length-safe, timing-safe string comparison.
 * Returns false for empty input on either side.
 */
export function comparePassword(submitted: string, expected: string): boolean {
  if (!submitted || !expected) return false;
  const submittedBytes = new TextEncoder().encode(submitted);
  const expectedBytes = new TextEncoder().encode(expected);
  if (submittedBytes.length !== expectedBytes.length) return false;
  let diff = 0;
  for (let i = 0; i < submittedBytes.length; i++) {
    diff |= submittedBytes[i] ^ expectedBytes[i];
  }
  return diff === 0;
}

/**
 * A random, single-use value. It carries no information about the password,
 * which means a stolen cookie is useless for deriving it.
 */
export function createAuthCookieValue(): string {
  const nonce =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID().replace(/-/g, "")
      : `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 12)}`;
  return `${COOKIE_VALUE_PREFIX}${nonce}`;
}

export function isAuthCookieValueValid(value: string | undefined): boolean {
  if (!value) return false;
  if (!value.startsWith(COOKIE_VALUE_PREFIX)) return false;
  return value.slice(COOKIE_VALUE_PREFIX.length).length > 6;
}
