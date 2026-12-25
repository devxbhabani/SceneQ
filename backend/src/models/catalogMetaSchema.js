import {
	boolean,
	integer,
	jsonb,
	pgTable,
	text,
	varchar,
} from "drizzle-orm/pg-core";
import { shows } from "./showSchema.js";
import { intersect } from "drizzle-orm/gel-core";

export const categories = pgTable("categories", {
	id: varchar("id", { length: 50 }).primaryKey(),
	label: varchar("label", { length: 80 }).notNull(),
	sortOrdet: integer("sort_order").default(0).notNull(),
	isActive: boolean("is_active").default(true).notNull(),
});

export const quickFilters = pgTable("quick_filters", {
	id: varchar("id", { length: 50 }).primaryKey(),
	label: varchar("label", { length: 80 }).notNull(),
	sortOrdet: integer("sort_order").default(0).notNull(),
	isActive: boolean("is_active").default(true).notNull(),
});

export const heroSpotlights = pgTable("hero_spotlights", {
	id: varchar("id", { length: 80 }).primaryKey(),
	showId: varchar("show_id", { length: 120 }).references(() => shows.id, {
		onDelete: "cascade",
	}),
	eyebrow: varchar("eyebrow", { length: 120 }).notNull(),
	title: varchar("title", { length: 200 }).notNull(),
	subtitle: text("subtitle").default([]).notNull(),
	image: text("image").notNull(),
	badges: jsonb("badges").default([]).notNull(),
	dateLabel: varchar("date_label", { length: 100 }).notNull(),
	venueLabel: varchar("venue_labek", { length: 150 }).notNull(),
	priceLabel: varchar("price_label", { length: 80 }).notNull(),
	ctaLabel: varchar("cta_label", { length: 60 }).notNull(),
	sortOrder: integer("sort_order").default(0).notNull(),
	isActive: boolean("is_active").default(true).notNull(),
});

export const curatedCollection = pgTable("curated_collection", {
	id: varchar("id", { length: 80 }).primaryKey(),
	title: varchar("title", { length: 120 }).notNull(),
	subtitle: text("subtitle").notNull(),
	count: varchar("count", { length: 40 }).notNull(),
	filterCategory: varchar("filter_category", { length: 50 }).notNull(),
	filterQuick: varchar("filter_quick", { length: 50 }).notNull(),
	accent: text("accent").notNull(),
	darkCard: boolean("dark_card").default(false).notNull(),
	sortOrder: integer("sort_order").default(0).notNull(),
	isActive: boolean("is_active").default(true).notNull(),
});

export const upcomingDrops = pgTable("upcoming_drops", {
	id: varchar("id", { length: 80 }).primaryKey(),
	tile: varchar("title", { length: 200 }).notNull(),
	date: varchar("date", { length: 80 }).notNull(),
	city: varchar("city", { length: 150 }).notNull(),
	tag: varchar("tag", { length: 100 }).notNull(),
	sortOrder: integer("sort_order").default(0).notNull(),
	isActive: boolean("is_active").default(true).notNull(),
});
