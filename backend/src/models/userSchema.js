import {
	boolean,
	date,
	integer,
	jsonb,
	pgEnum,
	pgTable,
	text,
	timestamp,
	uniqueIndex,
	uuid,
	varchar,
} from "drizzle-orm/pg-core";
import { ROLES, ROLES_VALUES } from "../constants/roles.js";

export const userRoleEnum = pgEnum("user_role", ROLES_VALUES);

export const users = pgTable("users", {
	id: uuid("id").defaultRandom().primaryKey(),
	name: varchar("name", { length: 120 }).notNull(),
	email: varchar("email", { length: 255 }).notNull().unique(),
	phone: varchar("phone", { length: 20 }).unique(),
	passwordHash: text("password_hash"),
	profilePicture: text("profile_picture"),
	dateOfBirth: date("date_of_birth"),
	role: userRoleEnum("role").default(ROLES.USER).notNull(),

	// { city: "Kolkata", state: "WB", country: "India", lat: 22.57, lng: 88.36 }
	location: jsonb("location").default({}).notNull(),

	// { genres: ["Sci-Fi", "Comedy"], languages: ["Hindi", "English"], notifications: true }
	preferences: jsonb("preferences").default({}).notNull(),

	isVerified: boolean("is_verified").default(false).notNull(),
	isActive: boolean("is_active").default(true).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true })
		.defaultNow()
		.notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true })
		.defaultNow()
		.notNull(),
});

export const savedItems = pgTable(
	"saved_items",
	{
		id: uuid("id").defaultRandom().primaryKey(),
		userId: uuid("user_id")
			.notNull()
			.references(() => users.id, { onDelete: "cascade" }),
		itemType: varchar("item_type", { length: 40 }).notNull(), // "MOVIE" | "EVENT" | "RESTAURANT"
		itemId: varchar("item_id", { length: 120 }).notNull(),
		createdAt: timestamp("created_at", { withTimezone: true })
			.defaultNow()
			.notNull(),
	},
	(table) => [
		uniqueIndex("saved_items_user_item_idx").on(
			table.userId,
			table.itemType,
			table.itemId,
		),
	],
);

export const bookings = pgTable("bookings", {
	id: uuid("id").defaultRandom().primaryKey(),
	bookingCode: varchar("booking_code", { length: 30 }).notNull().unique(),
	userId: uuid("user_id")
		.notNull()
		.references(() => users.id, { onDelete: "cascade" }),
	entityType: varchar("entity_type", { length: 40 }).notNull(), // "MOVIE" | "EVENT" | "RESTAURANT"
	entityId: varchar("entity_id", { length: 120 }).notNull(),
	venueName: varchar("venue_name", { length: 200 }).notNull(),
	showTime: timestamp("show_time", { withTimezone: true }).notNull(),
	seats: jsonb("seats").default([]).notNull(),
	totalAmountInr: integer("total_amount_inr").notNull(),
	status: varchar("status", { length: 30 }).default("CONFIRMED").notNull(), // "PENDING" | "CONFIRMED" | "CANCELLED"
	createdAt: timestamp("created_at", { withTimezone: true })
		.defaultNow()
		.notNull(),
});

export const paymentMethods = pgTable("payment_methods", {
	id: uuid("id").defaultRandom().primaryKey(),
	userId: uuid("user_id")
		.notNull()
		.references(() => users.id, { onDelete: "cascade" }),
	provider: varchar("provider", { length: 40 }).notNull(), // "RAZORPAY" | "STRIPE"
	methodType: varchar("method_type", { length: 30 }).notNull(),
	providerToken: text("provider_token").notNull(),
	brand: varchar("brand", { length: 40 }), // e.g. "visa" | "mastercard" | "gpay" | "phonepe"
	last4: varchar("last4", { length: 4 }),
	expiryMonth: integer("expiry_month"),
	expiryYear: integer("expiry_year"),
	isDefault: boolean("is_default").default(false).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true })
		.defaultNow()
		.notNull(),
});
