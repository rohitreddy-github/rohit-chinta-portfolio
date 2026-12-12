import { jwtVerify, SignJWT } from 'jose';

/** Edge-safe session helpers (used by proxy.ts and server code). */
export const SESSION_COOKIE = 'rnrc_admin';
export const SESSION_TTL_S = 7 * 24 * 60 * 60;

function key(): Uint8Array {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) throw new Error('SESSION_SECRET must be set (32+ characters)');
  return new TextEncoder().encode(secret);
}

export async function signSession(): Promise<string> {
  return new SignJWT({ role: 'owner' })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject('owner')
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL_S}s`)
    .sign(key());
}

export async function verifySessionToken(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  try {
    const { payload } = await jwtVerify(token, key(), { algorithms: ['HS256'] });
    return payload.sub === 'owner' && payload.role === 'owner';
  } catch {
    return false;
  }
}
