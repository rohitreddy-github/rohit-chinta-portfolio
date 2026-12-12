CREATE TABLE "messages" (
	"id" serial PRIMARY KEY NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"name" varchar(100) NOT NULL,
	"email" varchar(200) NOT NULL,
	"role" varchar(20) NOT NULL,
	"subject" varchar(150) NOT NULL,
	"body" text NOT NULL,
	"locale" varchar(2) NOT NULL,
	"ip_hash" varchar(64) NOT NULL,
	"read_at" timestamp with time zone,
	"archived" boolean DEFAULT false NOT NULL
);
--> statement-breakpoint
CREATE TABLE "page_views" (
	"id" serial PRIMARY KEY NOT NULL,
	"ts" timestamp with time zone DEFAULT now() NOT NULL,
	"path" varchar(200) NOT NULL,
	"locale" varchar(2),
	"referrer_host" varchar(120),
	"country" varchar(2),
	"device" varchar(10),
	"visitor_hash" varchar(64) NOT NULL,
	"event" varchar(20) DEFAULT 'pageview' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "rate_limits" (
	"key" varchar(100) PRIMARY KEY NOT NULL,
	"window_start" timestamp with time zone NOT NULL,
	"count" integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX "messages_created_idx" ON "messages" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "page_views_ts_idx" ON "page_views" USING btree ("ts");--> statement-breakpoint
CREATE INDEX "page_views_event_idx" ON "page_views" USING btree ("event");