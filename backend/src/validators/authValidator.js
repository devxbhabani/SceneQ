import { z } from "zod";

export const signupSchema = z.object({
	name: z.string().trim().min(2, "Name must be at least 2 characters").max(120),
	email: z.string().trim().email("Valid email is required"),
	phone: z
		.string()
		.trim()
		.regex(/^\+?[1-9]\d{7,14}$/, "Valid phone number is required")
		.optional(),
	password: z
		.string()
		.min(8, "Password must be at least 8 characters")
		.max(72, "Password too long"),
});

export const loginSchema = z.object({
	email: z.string().trim().email("Valid email is required"),
	password: z.string().min(1, "Password is required"),
});

export const verifyOtpSchema = z.object({
	identifier: z.string().trim().min(3, "Email or phone is required"),
	purpose: z.enum(["SIGNUP", "LOGIN"]),
	otp: z.string().trim().regex(/^\d{6}$/, "OTP must be 6 digits"),
});

export const resendOtpSchema = z.object({
	identifier: z.string().trim().min(3, "Email or phone is required"),
	purpose: z.enum(["SIGNUP", "LOGIN"]),
});
