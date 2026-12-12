'use server';

import { eq } from 'drizzle-orm';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { endSession, requireAdmin, startSession, verifyPassword } from '@/lib/auth';
import { getDb, schema } from '@/lib/db';
import { hashIp } from '@/lib/hash';
import { rateLimit, storeFor } from '@/lib/rate-limit';
import { clientIp } from '@/lib/request';

export type LoginState = { error?: 'invalid' | 'rate' | 'config' };

export async function login(_prev: LoginState, data: FormData): Promise<LoginState> {
  if (!process.env.ADMIN_PASSWORD_HASH || !process.env.SESSION_SECRET) return { error: 'config' };
  const ip = clientIp(await headers());
  // 5 attempts per 15 minutes per hashed IP
  const decision = await rateLimit(storeFor(getDb()), `login:${hashIp(ip)}`, {
    limit: 5,
    windowMs: 15 * 60 * 1000,
  });
  if (!decision.allowed) return { error: 'rate' };
  if (!(await verifyPassword(String(data.get('password') ?? '')))) return { error: 'invalid' };
  await startSession();
  redirect('/admin');
}

export async function logout() {
  await endSession();
  redirect('/admin/login');
}

const idSchema = z.coerce.number().int().positive();

export async function markRead(data: FormData) {
  await requireAdmin();
  const db = getDb();
  if (!db) return;
  const id = idSchema.parse(data.get('id'));
  const unread = data.get('unread') === '1';
  await db
    .update(schema.messages)
    .set({ readAt: unread ? null : new Date() })
    .where(eq(schema.messages.id, id));
  revalidatePath('/admin');
}

export async function archive(data: FormData) {
  await requireAdmin();
  const db = getDb();
  if (!db) return;
  const id = idSchema.parse(data.get('id'));
  await db
    .update(schema.messages)
    .set({ archived: true, readAt: new Date() })
    .where(eq(schema.messages.id, id));
  revalidatePath('/admin');
}
