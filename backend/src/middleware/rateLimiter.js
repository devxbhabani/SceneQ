import { rateLimit } from "express-rate-limit";

export const authLimiter = rateLimit({
	windowMs: 15 * 60 * 1000, // 15 mins
	max: 15,
	standardHeaders: true,
	legacyHeaders: false,
	message: {
		status: "error",
		message: "Too many auth attemps. Try again after 15 minutes.",
	},
});

export const verifyOtpLimiter = rateLimit({
	windowMs: 10 * 60 * 1000,
	max: 10,
	standardHeaders: true,
	legacyHeaders: false,
	message: {
		status: "error",
		message: "Too many OTP verification attempts. Try again later",
	},
});

export const resendOtpLimiter = rateLimit({
	windowMs: 10 * 60 * 1000, //10 mins
	max: 3, // max 3 resend request per window
	standardHeaders: true,
	legacyHeaders: false,
	message: {
		status: "error",
		message: "OTP resend limit reached. Please wait 10 minutes.",
	},
});
