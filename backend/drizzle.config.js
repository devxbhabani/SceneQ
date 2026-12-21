import "dotenv/config";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
	schema: ["./src/models/userSchema.js", "./src/models/otpSchema.js"],
	out: "./drizzle",
	dialect: "postgresql",
	dbCredentials: {
		url: process.env.DB_CONNECTION,
	},
});
