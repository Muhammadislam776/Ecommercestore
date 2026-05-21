import crypto from 'node:crypto';

export function generateResetToken() {
  return crypto.randomBytes(32).toString('hex');
}

export function hashResetToken(token: string) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

export function buildResetUrl(origin: string, token: string) {
  const url = new URL('/reset-password', origin);
  url.searchParams.set('token', token);
  return url.toString();
}
