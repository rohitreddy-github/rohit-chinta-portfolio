import {
  contactSchema,
  MIN_FILL_MS,
  type ContactField,
  type ContactInput,
  type ContactState,
} from './schema';
import { rateLimit, type RateLimitStore } from '../rate-limit';

export const CONTACT_LIMIT = { limit: 3, windowMs: 60 * 60 * 1000 };

export type ContactDeps = {
  store: RateLimitStore;
  ipHash: string;
  now: number;
  save: (input: ContactInput) => Promise<void>;
  send: (input: ContactInput) => Promise<{ ok: boolean }>;
};

/**
 * The contact pipeline (§11.2), independent of Next.js so it can be unit-tested:
 * validate → honeypot → min fill time → rate limit → store → email.
 */
export async function processContact(data: FormData, deps: ContactDeps): Promise<ContactState> {
  // 1. honeypot: pretend success so bots learn nothing
  if (String(data.get('website') ?? '').trim() !== '') return { status: 'ok' };

  // 2. validate
  const parsed = contactSchema.safeParse({
    name: data.get('name'),
    email: data.get('email'),
    role: data.get('role'),
    subject: data.get('subject'),
    message: data.get('message'),
    locale: data.get('locale') ?? 'en',
  });
  if (!parsed.success) {
    const fields = [...new Set(parsed.error.issues.map((i) => i.path[0]))].filter(
      (f): f is ContactField => ['name', 'email', 'role', 'subject', 'message'].includes(String(f)),
    );
    return { status: 'error', code: 'validation', fields };
  }

  // 3. minimum fill time (only enforceable when JS stamped the start time)
  const started = Number(data.get('startedAt'));
  if (Number.isFinite(started) && started > 0 && deps.now - started < MIN_FILL_MS) {
    return { status: 'error', code: 'tooFast' };
  }

  // 4. rate limit: 3 per hour per hashed IP
  const decision = await rateLimit(deps.store, `contact:${deps.ipHash}`, {
    ...CONTACT_LIMIT,
    now: new Date(deps.now),
  });
  if (!decision.allowed) return { status: 'error', code: 'rate' };

  // 5. store, 6. email
  try {
    await deps.save(parsed.data);
  } catch (e) {
    console.error('[contact] db insert failed', e instanceof Error ? e.message : e);
    return { status: 'error', code: 'generic' };
  }
  const mail = await deps.send(parsed.data);
  // The message is safely stored even if email delivery fails; it shows up in /admin.
  if (!mail.ok) console.error('[contact] email delivery failed; message kept in DB');
  return { status: 'ok' };
}
