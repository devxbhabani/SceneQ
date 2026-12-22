import express from "express";
import {
	login,
	resendOtp,
	signup,
	verifyOtp,
	oauthSync,
} from "../controllers/authController.js";
import {
	authLimiter,
	resendOtpLimiter,
	verifyOtpLimiter,
} from "../middleware/rateLimiter.js";
import { validate } from "../middleware/validate.js";
import {
	loginSchema,
	resendOtpSchema,
	signupSchema,
	verifyOtpSchema,
} from "../validators/authValidator.js";

const router = express.Router();

router.post("/signup", authLimiter, validate(signupSchema), signup);
router.post("/login", authLimiter, validate(loginSchema), login);
router.post(
	"/verify-otp",
	verifyOtpLimiter,
	validate(verifyOtpSchema),
	verifyOtp,
);
router.post(
	"/resend-otp",
	resendOtpLimiter,
	validate(resendOtpSchema),
	resendOtp,
);
router.post("/oauth-sync", authLimiter, oauthSync);

export default router;
