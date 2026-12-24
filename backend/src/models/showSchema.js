import {
	boolean,
	doublePrecision,
	integer,
	pgTable,
	primaryKey,
	text,
	timestamp,
	varchar,
} from "drizzle-orm/pg-core";

export const cities = pgTable("cities", {
	id: varchar("id", { length: 50 }).primaryKey(),
	name: varchar("name", { length: 100 }).notNull(),
	tag: varchar("tag", { length: 100 }).default("").notNull(),
	popular: boolean("popular").default(false).notNull(),
	lat: doublePrecision("lat").notNull(),
	lng: doublePrecision("lng").notNull(),
	createdAt: timestamp("created_at", { withTimezone: true })
		.defaultNow()
		.notNull(),
});

export const shows = pgTable("shows", {
	id: varchar("id", { length: 120 }).primaryKey(),
	title: varchar("title", { length: 200 }).notNull(),
	category: varchar("category", { length: 50 }).notNull(),
	genre: varchar("genre", { length: 120 }).notNull(),
	language: varchar("language", { length: 120 }).notNull(),
	format: varchar("format", { length: 100 }).notNull(),
	rating: varchar("rating", { length: 10 }).default("0.0").notNull(),
	votes: varchar("votes", { length: 20 }).default("0").notNull(),
	price: integer("price").notNull(),
	dateTag: varchar("date_tag", { length: 30 }).notNull(),
	isImax: boolean("is_imax").default(false).notNull(),
	sellingFast: boolean("selling_fast").default(false).notNull(),
	venue: varchar("venue", { length: 200 }).notNull(),
	dateText: varchar("date_text", { length: 120 }).notNull(),
	duration: varchar("duration", { length: 40 }).notNull(),
	ageRating: varchar("age_rating", { length: 20 }).notNull(),
	image: text("image").notNull(),
	gradient: varchar("gradient", { length: 120 }).default("").notNull(),
	description: text("description").notNull(),
	isActive: boolean("is_active").default(true).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true })
		.defaultNow()
		.notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true })
		.defaultNow()
		.notNull(),
});

export const showCities = pgTable(
	"show_cities",
	{
		showId: varchar("show_id", { length: 120 })
			.notNull()
			.references(() => shows.id, { onDelete: "cascade" }),
		cityId: varchar("city_id", { length: 50 })
			.notNull()
			.references(() => cities.id, { onDelete: "cascade" }),
	},
	(table) => [primaryKey({ columns: [table.showId, table.cityId] })],
);

export const showTimes = pgTable("showtimes", {
	id: varchar("id", { length: 60 }).primaryKey(),
	showId: varchar("show_id", { length: 120 })
		.notNull()
		.references(() => shows.id, { onDelete: "cascade" }),
	venue: varchar("venue", { length: 200 }).notNull(),
	time: varchar("time", { length: 40 }).notNull(),
	format: varchar("format", { length: 60 }).notNull(),
});
