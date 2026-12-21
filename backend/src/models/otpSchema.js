import {
	integer,
	pgTable,
	text,
	timestamp,
	uuid,
	varchar,
} from "drizzle-orm/pg-core";

export const otpTokens = pgTable("otp_token", {
	id: uuid("id").defaultRandom().primaryKey(),
	identifier: varchar("identifier", { length: 255 }).notNull(), // email or phone
	purpose: varchar("purpose", { length: 20 }).notNull(), // "SIGNUP" | "LOGIN"
	otpHash: text("otp_hash").notNull(),
	attempts: integer("attempts").default(0).notNull(),
	lastSentAt: timestamp("last_sent_at", { withTimezone: true })
		.defaultNow()
		.notNull(),
	expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
	consumedAt: timestamp("consumed_at", { withTimezone: true }),
	createdAt: timestamp("created_at", { withTimezone: true })
		.defaultNow()
		.notNull(),
});
