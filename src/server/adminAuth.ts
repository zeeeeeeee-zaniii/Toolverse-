import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import type { AuthStatusResponse, RoleKey } from '../admin/types.ts';

interface ScryptCredential {
  salt: string;
  hashHex: string;
}

interface ActiveSession {
  id: string;
  actor: 'Zainab Fatima';
  role: RoleKey;
  expiresAt: number;
}

interface RateBucket {
  failures: number;
  windowStart: number;
  blockedUntil: number;
}

const SESSION_TTL_MS = 12 * 60 * 60 * 1000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_FAILURES_PER_WINDOW = 6;
const LOCKOUT_MS = 10 * 60 * 1000;
export const MINIMUM_SETUP_PASSCODE_LENGTH = 12;

const runtimeSessionSecret =
  process.env.ADMIN_SESSION_SECRET && process.env.ADMIN_SESSION_SECRET.trim().length >= 16
    ? process.env.ADMIN_SESSION_SECRET.trim()
    : crypto.randomBytes(32).toString('hex');

const runtimePreviewSecret =
  process.env.PREVIEW_TOKEN_SECRET && process.env.PREVIEW_TOKEN_SECRET.trim().length >= 16
    ? process.env.PREVIEW_TOKEN_SECRET.trim()
    : crypto.randomBytes(32).toString('hex');

let firstRunCredential: ScryptCredential | null = null;
let cachedEnvSource: string | null = null;
let cachedEnvCredential: ScryptCredential | null = null;

const activeSessions = new Map<string, ActiveSession>();
const rateBuckets = new Map<string, RateBucket>();

function hashPasscode(passcode: string, existingSalt?: string): ScryptCredential {
  const salt = existingSalt ?? crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(passcode, salt, 64, { N: 16384, r: 8, p: 1 });
  return { salt, hashHex: derived.toString('hex') };
}

function verifyPasscodeAgainst(passcode: string, stored: ScryptCredential): boolean {
  const candidate = crypto.scryptSync(passcode, stored.salt, 64, { N: 16384, r: 8, p: 1 });
  const target = Buffer.from(stored.hashHex, 'hex');
  if (candidate.length !== target.length) {
    return false;
  }
  return crypto.timingSafeEqual(candidate, target);
}

function getEnvPasscodeCredential(): ScryptCredential | null {
  const envVal = process.env.ADMIN_PASSCODE?.trim() ?? '';
  if (!envVal) {
    return null;
  }
  if (cachedEnvSource !== envVal || !cachedEnvCredential) {
    cachedEnvSource = envVal;
    cachedEnvCredential = hashPasscode(envVal);
  }
  return cachedEnvCredential;
}

export function getAuthMode(): AuthStatusResponse['mode'] {
  if (getEnvPasscodeCredential()) {
    return 'env-configured';
  }
  return firstRunCredential ? 'first-run-claimed' : 'first-run-open';
}

export function getClientIp(req: Request): string {
  const remote = req.socket?.remoteAddress || req.ip || 'unknown';
  return String(remote);
}

export function checkAuthRateLimit(ip: string): { allowed: true } | { allowed: false; retryAfterSec: number } {
  const now = Date.now();
  const bucket = rateBuckets.get(ip);
  if (!bucket) {
    return { allowed: true };
  }
  if (bucket.blockedUntil > now) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((bucket.blockedUntil - now) / 1000)),
    };
  }
  if (now - bucket.windowStart > RATE_WINDOW_MS) {
    rateBuckets.delete(ip);
  }
  return { allowed: true };
}

export function recordAuthFailure(ip: string): void {
  const now = Date.now();
  const bucket = rateBuckets.get(ip);
  if (!bucket || now - bucket.windowStart > RATE_WINDOW_MS) {
    rateBuckets.set(ip, { failures: 1, windowStart: now, blockedUntil: 0 });
    return;
  }
  bucket.failures += 1;
  if (bucket.failures >= MAX_FAILURES_PER_WINDOW) {
    bucket.blockedUntil = now + LOCKOUT_MS;
  }
}

export function clearAuthFailures(ip: string): void {
  rateBuckets.delete(ip);
}

function signToken(payloadObj: Record<string, unknown>, secret: string): string {
  const payloadB64 = Buffer.from(JSON.stringify(payloadObj), 'utf8').toString('base64url');
  const sigB64 = crypto.createHmac('sha256', secret).update(payloadB64).digest('base64url');
  return `${payloadB64}.${sigB64}`;
}

function verifySignedToken<T extends Record<string, unknown>>(token: string, secret: string): T | null {
  const parts = token.split('.');
  if (parts.length !== 2) {
    return null;
  }
  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64) {
    return null;
  }
  const expectedSig = crypto.createHmac('sha256', secret).update(payloadB64).digest();
  let providedSig: Buffer;
  try {
    providedSig = Buffer.from(sigB64, 'base64url');
  } catch {
    return null;
  }
  if (expectedSig.length !== providedSig.length || !crypto.timingSafeEqual(expectedSig, providedSig)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as T;
    return parsed;
  } catch {
    return null;
  }
}

export function issueAdminSession(): { token: string; actor: 'Zainab Fatima'; role: RoleKey; expiresAt: string } {
  const id = crypto.randomUUID();
  const expiresAt = Date.now() + SESSION_TTL_MS;
  activeSessions.set(id, {
    id,
    actor: 'Zainab Fatima',
    role: 'super-admin',
    expiresAt,
  });
  const token = signToken(
    {
      sid: id,
      sub: 'Zainab Fatima',
      exp: expiresAt,
    },
    runtimeSessionSecret,
  );
  return {
    token,
    actor: 'Zainab Fatima',
    role: 'super-admin',
    expiresAt: new Date(expiresAt).toISOString(),
  };
}

export function bootstrapFirstRunPasscode(passcode: string): { ok: true } | { ok: false; message: string } {
  if (getEnvPasscodeCredential()) {
    return { ok: false, message: 'Sign-in code is already managed by workspace configuration.' };
  }
  if (firstRunCredential) {
    return { ok: false, message: 'Sign-in code has already been set for this session.' };
  }
  const normalized = passcode.trim();
  if (normalized.length < MINIMUM_SETUP_PASSCODE_LENGTH || normalized.length > 128) {
    return {
      ok: false,
      message: `Choose a sign-in code between ${MINIMUM_SETUP_PASSCODE_LENGTH} and 128 characters.`,
    };
  }
  firstRunCredential = hashPasscode(normalized);
  return { ok: true };
}

export function verifyAdminPasscode(passcode: string): boolean {
  const trimmed = passcode.trim();
  if (!trimmed) {
    return false;
  }
  const envCred = getEnvPasscodeCredential();
  if (envCred) {
    return verifyPasscodeAgainst(trimmed, envCred);
  }
  if (firstRunCredential) {
    return verifyPasscodeAgainst(trimmed, firstRunCredential);
  }
  return false;
}

export function resolveSessionFromRequest(req: Request): ActiveSession | null {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  const payload = verifySignedToken<{ sid?: string; exp?: number }>(token, runtimeSessionSecret);
  if (!payload || !payload.sid || typeof payload.exp !== 'number') {
    return null;
  }
  if (Date.now() > payload.exp) {
    activeSessions.delete(payload.sid);
    return null;
  }
  const session = activeSessions.get(payload.sid);
  if (!session || Date.now() > session.expiresAt) {
    if (session) activeSessions.delete(session.id);
    return null;
  }
  return session;
}

export function revokeSessionFromRequest(req: Request): void {
  const session = resolveSessionFromRequest(req);
  if (session) {
    activeSessions.delete(session.id);
  }
}

export function requireSuperAdmin(req: Request, res: Response, next: NextFunction): void {
  const session = resolveSessionFromRequest(req);
  if (!session || session.role !== 'super-admin') {
    res.status(401).json({
      error: 'Please sign in as Zainab Fatima to access the editorial workbench.',
    });
    return;
  }
  (req as Request & { adminSession?: ActiveSession }).adminSession = session;
  next();
}

export function signPreviewToken(toolId: string, locale: string, ttlMinutes: number): {
  token: string;
  expiresAt: string;
} {
  const exp = Date.now() + Math.max(5, Math.min(240, ttlMinutes)) * 60 * 1000;
  const token = signToken(
    {
      tid: toolId,
      loc: locale,
      exp,
      nonce: crypto.randomBytes(6).toString('hex'),
    },
    runtimePreviewSecret,
  );
  return {
    token,
    expiresAt: new Date(exp).toISOString(),
  };
}

export function verifyPreviewToken(
  token: string,
): { valid: true; toolId: string; locale: string; expiresAt: string } | { valid: false; reason: string } {
  const payload = verifySignedToken<{ tid?: string; loc?: string; exp?: number }>(
    token,
    runtimePreviewSecret,
  );
  if (!payload || !payload.tid || !payload.loc || typeof payload.exp !== 'number') {
    return { valid: false, reason: 'This draft preview link is invalid or tampered.' };
  }
  if (Date.now() > payload.exp) {
    return { valid: false, reason: 'This draft preview link has expired. Generate a fresh preview link from the workbench.' };
  }
  return {
    valid: true,
    toolId: payload.tid,
    locale: payload.loc,
    expiresAt: new Date(payload.exp).toISOString(),
  };
}
