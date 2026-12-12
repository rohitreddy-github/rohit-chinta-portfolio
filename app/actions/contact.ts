'use server';

import { headers } from 'next/headers';
import { getDb, schema } from '@/lib/db';
import { sendContactEmail } from '@/lib/email';
import { dailyVisitorHash, hashIp } from '@/lib/hash';
import { clientIp } from '@/lib/request';
import { storeFor } from '@/lib/rate-limit';
import { processContact } from '@/lib/contact/process';
import type { ContactState } from '@/lib/contact/schema';

export async function submitContact(_prev: ContactState, data: FormData): Promise<ContactState> {
  const h = await headers();
  const ip = clientIp(h);
  const db = getDb();
  const ipHash = hashIp(ip);

  const result = await processContact(data, {
    store: storeFor(db),
    ipHash,
    now: Date.now(),
    save: async (input) => {
      if (!db) {
        // Validation errors are still reported first; a missing DB only fails the final step.
        if (process.env.NODE_ENV === 'production') throw new Error('DATABASE_URL is not set');
        console.warn('[contact] no DATABASE_URL: message not stored (dev).');
        return;
      }
      await db.insert(schema.messages).values({
        name: input.name,
        email: input.email,
        role: input.role,
        subject: input.subject,
        body: input.message,
        locale: input.locale,
        ipHash,
      });
    },
    send: sendContactEmail,
  });

  if (result.status === 'ok' && db) {
    await db
      .insert(schema.pageViews)
      .values({
        path: '/contact',
        locale: String(data.get('locale') ?? 'en').slice(0, 2),
        visitorHash: dailyVisitorHash(ip, h.get('user-agent') ?? ''),
        country: h.get('x-vercel-ip-country')?.slice(0, 2) ?? null,
        event: 'contact_submit',
      })
      .catch(() => {});
  }
  return result;
}
