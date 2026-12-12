import {
  boolean,
  index,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from 'drizzle-orm/pg-core';

export const messages = pgTable(
  'messages',
  {
    id: serial('id').primaryKey(),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    name: varchar('name', { length: 100 }).notNull(),
    email: varchar('email', { length: 200 }).notNull(),
    role: varchar('role', { length: 20 }).notNull(),
    subject: varchar('subject', { length: 150 }).notNull(),
    body: text('body').notNull(),
    locale: varchar('locale', { length: 2 }).notNull(),
    ipHash: varchar('ip_hash', { length: 64 }).notNull(),
    readAt: timestamp('read_at', { withTimezone: true }),
    archived: boolean('archived').notNull().default(false),
  },
  (t) => [index('messages_created_idx').on(t.createdAt)],
);

export const PAGE_EVENTS = ['pageview', 'cv_download', 'terminal_cmd', 'contact_submit'] as const;
export type PageEvent = (typeof PAGE_EVENTS)[number];

export const pageViews = pgTable(
  'page_views',
  {
    id: serial('id').primaryKey(),
    ts: timestamp('ts', { withTimezone: true }).notNull().defaultNow(),
    path: varchar('path', { length: 200 }).notNull(),
    locale: varchar('locale', { length: 2 }),
    referrerHost: varchar('referrer_host', { length: 120 }),
    country: varchar('country', { length: 2 }),
    device: varchar('device', { length: 10 }),
    visitorHash: varchar('visitor_hash', { length: 64 }).notNull(),
    event: varchar('event', { length: 20 }).$type<PageEvent>().notNull().default('pageview'),
  },
  (t) => [index('page_views_ts_idx').on(t.ts), index('page_views_event_idx').on(t.event)],
);

export const rateLimits = pgTable('rate_limits', {
  key: varchar('key', { length: 100 }).primaryKey(),
  windowStart: timestamp('window_start', { withTimezone: true }).notNull(),
  count: integer('count').notNull(),
});
