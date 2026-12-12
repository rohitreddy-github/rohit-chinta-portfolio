import { createHash } from 'node:crypto';

function salt(): string {
  const s = process.env.IP_HASH_SALT;
  if (!s && process.env.NODE_ENV === 'production') throw new Error('IP_HASH_SALT is not set');
  return s ?? 'dev-only-salt';
}

export function sha256(input: string): string {
  return createHash('sha256').update(input).digest('hex');
}

/** Stable salted hash of an IP for rate limiting. The raw IP is never stored. */
export function hashIp(ip: string): string {
  return sha256(`ip:${ip}:${salt()}`);
}

/** Visitor hash that changes every UTC day, so visits cannot be linked across days. */
export function dailyVisitorHash(ip: string, userAgent: string, now = new Date()): string {
  const day = now.toISOString().slice(0, 10);
  return sha256(`v:${day}:${ip}:${userAgent}:${salt()}`);
}
