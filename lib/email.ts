import 'server-only';
import { Resend } from 'resend';
import type { ContactInput } from './contact/schema';

const ROLE_LABEL: Record<ContactInput['role'], string> = {
  professor: 'Professor / Admissions',
  recruiter: 'Recruiter',
  student: 'Student',
  other: 'Other',
};

function escapeHtml(s: string) {
  return s.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!,
  );
}

/** Sends the contact message to CONTACT_TO_EMAIL with reply-to set to the visitor. */
export async function sendContactEmail(
  input: ContactInput,
): Promise<{ ok: boolean; skipped?: boolean }> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn('[contact] RESEND_API_KEY / CONTACT_TO_EMAIL not set: email skipped (dev).');
      return { ok: true, skipped: true };
    }
    return { ok: false };
  }
  const resend = new Resend(key);
  const subject = `[RNRC//OS] ${ROLE_LABEL[input.role]}: ${input.subject}`.slice(0, 180);
  const text = [
    `From: ${input.name} <${input.email}>`,
    `Role: ${ROLE_LABEL[input.role]}`,
    `Locale: ${input.locale}`,
    '',
    input.message,
  ].join('\n');
  const { error } = await resend.emails.send({
    // Until a custom domain is verified in Resend, the sender must be onboarding@resend.dev
    from: process.env.CONTACT_FROM_EMAIL || 'RNRC//OS <onboarding@resend.dev>',
    to: [to],
    replyTo: input.email,
    subject,
    text,
    html: `<pre style="font:14px/1.5 ui-monospace,monospace;white-space:pre-wrap">${escapeHtml(text)}</pre>`,
  });
  if (error) console.error('[contact] resend error', error.name);
  return { ok: !error };
}
