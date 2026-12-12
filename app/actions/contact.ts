'use server';

import type { ContactState } from '@/lib/contact/schema';

// Phase 4 placeholder: the real implementation (validation, honeypot, rate limit, DB, Resend) lands in Phase 6.
export async function submitContact(prev: ContactState, data: FormData): Promise<ContactState> {
  void prev;
  void data;
  return { status: 'error', code: 'generic' };
}
