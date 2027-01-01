import {
	boolean,
	date,
	doublePrecision,
	integer,
	jsonb,
	pgEnum,
	pgTable,
	text,
	timestamp,
	uuid,
	varchar,
} from "drizzle-orm/pg-core";
import { cities, shows } from "./showSchema.js";

export const sessionStatusEnum = pgEnum("session_status", [
	"AVAILABLE",
	"FAST_FILLING",
	"SOLD_OUT",
]);

// physical cinemas, clubs, arenas,cafes
export const venues = pgTable("venues", {
	id: varchar("id", { length: 120 }).primaryKey(),
	cityId: varchar("city_id", { length: 50 })
		.notNull()
		.references(() => cities.id, { onDelete: "cascade" }),
	name: varchar("name", { length: 200 }).notNull(),
	address: text("address").default("").notNull(),
	logoUrl: text("logo_url").default("").notNull(),
	lat: doublePrecision("lat"),
	lng: doublePrecision("lng"),
	cancellable: boolean("cancellable").default(true).notNull(),
	hasMTicket: boolean("has_m_ticket").default(true).notNull(),
	hasFnb: boolean("has_fnb").default(false).notNull(),
	info: jsonb("info").default([]).notNull(), // "know more" swction
});

//indivisual date, time, venue screenings/shows
export const showSessions = pgTable("show_sessions", {
	id: uuid("id").defaultRandom().primaryKey(),
	showId: varchar("show_id", { length: 120 })
		.notNull()
		.references(() => shows.id, { onDelete: "cascade" }),
	venueId: varchar("venue_id", { length: 120 })
		.notNull()
		.references(() => venues.id, { onDelete: "cascade" }),
	cityId: varchar("city_id", { length: 50 })
		.notNull()
		.references(() => cities.id, { onDelete: "cascade" }),
	sessionDate: date("session_date").notNull(),
	startTime: varchar("start_time", { length: 20 }).notNull(),
	format: varchar("format", { length: 60 }).default("").notNull(),
	language: varchar("language", { length: 60 }).default("").notNull(),
	subtitles: varchar("subtitles", { length: 10 }).default("").notNull(),
	status: sessionStatusEnum("status").default("AVAILABLE").notNull(),
	minPrice: integer("min_price").notNull(),
	maxPrice: integer("max_price").notNull(),
	totalSeats: integer("total_seats").default(100).notNull(),
	availableSeats: integer("available_seats").default(100).notNull(),
});

// tiered tickets (silver, gold, fanpit, platinum,early birs, etc..)
export const ticketTiers = pgTable("ticket_tiers", {
	id: uuid("id").defaultRandom().primaryKey(),
	sessionId: uuid("session_id")
		.notNull()
		.references(() => showSessions.id, { onDelete: "cascade" }),
	name: varchar("name", { length: 120 }).notNull(), // "Silver - Phase 2"
	price: integer("price").notNull(),
	status: sessionStatusEnum("status").default("AVAILABLE").notNull(),
	description: text("description").default("").notNull(),
	perks: jsonb("perks").default([]).notNull(),
	totalQty: integer("total_qty").default(100).notNull(),
	remainingQty: integer("remaining_qty").default(100).notNull(),
	maxPerOrder: integer("max_per_order").default(10).notNull(),
	sortOrder: integer("sort_order").default(0).notNull(),
});
