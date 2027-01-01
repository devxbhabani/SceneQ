import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as otpSchema from "../models/otpSchema.js";
import * as userSchema from "../models/userSchema.js";
import * as showSchema from "../models/showSchema.js";
import * as catalogMetaSchema from "../models/catalogMetaSchema.js";
import * as venueBookingSchema from "../models/venueBookingSchema.js";

if (!process.env.DB_CONNECTION) {
	throw new Error("DB_CONNECTION is missing in backend/.env");
}

const sql = neon(process.env.DB_CONNECTION);
export const db = drizzle(sql, {
	schema: {
		...userSchema,
		...otpSchema,
		...showSchema,
		...catalogMetaSchema,
		...venueBookingSchema,
	},
});
