import { z } from 'zod';

export const CONTACT_ROLES = ['professor', 'recruiter', 'student', 'other'] as const;
export const MIN_FILL_MS = 3000;

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  role: z.enum(CONTACT_ROLES),
  subject: z.string().trim().min(3).max(150),
  message: z.string().trim().min(10).max(5000),
  locale: z.enum(['en', 'de']).default('en'),
});
export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = 'name' | 'email' | 'role' | 'subject' | 'message';

export type ContactState =
  | { status: 'idle' }
  | { status: 'ok' }
  | {
      status: 'error';
      code: 'validation' | 'rate' | 'tooFast' | 'generic';
      fields?: ContactField[];
    };
