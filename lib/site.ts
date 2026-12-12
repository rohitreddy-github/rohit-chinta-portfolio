import { encodeContact } from './obfuscate';
import { profile } from '@/content';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(
  /\/$/,
  '',
);

/** Encoded contact values, safe to pass to client components. */
export function contactTokens() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? '';
  return {
    email: email ? encodeContact(email) : '',
    phone: encodeContact(profile.phone),
  };
}
