import { requireAdmin } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { getStats } from '@/lib/admin/queries';
import { BarChart } from '@/components/admin/BarChart';
import { Monogram } from '@/components/ui/Monogram';
import { archive, logout, markRead } from './actions';

function Table({
  title,
  rows,
  highlight,
}: {
  title: string;
  rows: { key: string | null; n: number }[];
  highlight?: string;
}) {
  const total = rows.reduce((s, r) => s + r.n, 0) || 1;
  return (
    <section className="card p-4">
      <h2 className="text-hud text-muted mb-3">{title}</h2>
      {rows.length === 0 ? <p className="text-muted font-mono text-sm">no data yet</p> : null}
      <ul className="space-y-1 font-mono text-sm">
        {rows.map((r) => (
          <li
            key={r.key ?? '∅'}
            className={r.key === highlight ? 'text-accent-ink font-bold' : undefined}
          >
            <div className="flex justify-between gap-3">
              <span className="truncate">
                {r.key ?? '∅'}
                {r.key === highlight ? ' ◂ DE' : ''}
              </span>
              <span>{r.n}</span>
            </div>
            <div className="bg-line h-1">
              <div className="bg-yellow h-1" style={{ width: `${(r.n / total) * 100}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="border-yellow bg-raised border-2 p-3">
      <p className="text-hud text-muted">{label}</p>
      <p className="font-display text-accent-ink text-4xl leading-none font-bold">{value}</p>
    </div>
  );
}

export default async function AdminPage() {
  await requireAdmin();
  const db = getDb();

  return (
    <main className="wrap py-8">
      <header className="mb-8 flex flex-wrap items-center gap-4">
        <Monogram size={28} />
        <h1 className="text-h3">RNRC//OS · admin</h1>
        <form action={logout} className="ml-auto">
          <button className="btn btn-ghost" type="submit">
            logout
          </button>
        </form>
      </header>

      {!db ? (
        <p className="card text-orange-ink p-4 font-mono text-sm">
          DATABASE_URL is not configured. Connect Neon in Vercel (Storage → Neon) and run `npm run
          db:migrate`.
        </p>
      ) : (
        <Dashboard />
      )}
    </main>
  );
}

async function Dashboard() {
  const s = await getStats(getDb()!);
  const totalViews = s.days.reduce((a, d) => a + d.views, 0);
  const unread = s.inbox.filter((m) => !m.readAt).length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        <Stat label="views · 30 d" value={totalViews} />
        <Stat label="CV downloads" value={s.cvDownloads} />
        <Stat label="terminal cmds" value={s.terminalCommands} />
        <Stat label="contact sends" value={s.contactSubmits} />
        <Stat label="unread msgs" value={unread} />
      </div>

      <section className="card p-4">
        <h2 className="text-hud text-muted mb-3">visits per day · 30 days</h2>
        <BarChart data={s.days} />
      </section>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Table title="top pages" rows={s.pages} />
        <Table title="top referrers" rows={s.referrers} />
        <Table title="countries (visitors)" rows={s.countries} highlight="DE" />
        <Table title="locale split" rows={s.locales} />
      </div>

      <section className="card p-4">
        <h2 className="text-hud text-muted mb-3">inbox · {s.inbox.length} messages</h2>
        {s.inbox.length === 0 ? <p className="text-muted font-mono text-sm">no messages</p> : null}
        <ul className="divide-line divide-y">
          {s.inbox.map((m) => (
            <li key={m.id} className="py-4">
              <details>
                <summary className="flex cursor-pointer flex-wrap items-baseline gap-x-3 gap-y-1">
                  {!m.readAt ? <span className="chip chip-solid">new</span> : null}
                  <span className="font-medium">{m.subject}</span>
                  <span className="text-muted text-sm">
                    {m.name} · {m.role} · {m.locale.toUpperCase()}
                  </span>
                  <span className="text-muted ml-auto font-mono text-xs">
                    {m.createdAt.toISOString().slice(0, 16).replace('T', ' ')}
                  </span>
                </summary>
                <div className="mt-3 space-y-3">
                  <p className="font-mono text-sm">
                    <a
                      className="link"
                      href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.subject}`)}`}
                    >
                      {m.email}
                    </a>
                  </p>
                  <p className="whitespace-pre-wrap">{m.body}</p>
                  <div className="flex gap-2">
                    <form action={markRead}>
                      <input type="hidden" name="id" value={m.id} />
                      {m.readAt ? <input type="hidden" name="unread" value="1" /> : null}
                      <button className="btn btn-ghost" type="submit">
                        {m.readAt ? 'mark unread' : 'mark read'}
                      </button>
                    </form>
                    <form action={archive}>
                      <input type="hidden" name="id" value={m.id} />
                      <button className="btn btn-ghost" type="submit">
                        archive
                      </button>
                    </form>
                  </div>
                </div>
              </details>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
