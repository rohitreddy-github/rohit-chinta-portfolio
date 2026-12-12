import { NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { getStats } from '@/lib/admin/queries';

/** JSON export of the dashboard data. Session verified server-side. */
export async function GET() {
  if (!(await isAuthenticated()))
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const db = getDb();
  if (!db) return NextResponse.json({ error: 'no database' }, { status: 503 });
  const { inbox, ...stats } = await getStats(db);
  return NextResponse.json(
    { ...stats, inboxCount: inbox.length },
    { headers: { 'cache-control': 'no-store' } },
  );
}
