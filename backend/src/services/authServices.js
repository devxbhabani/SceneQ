import bcrypt from "bcryptjs";
import { eq, or } from "drizzle-orm";
import { db } from "../config/db.js";
import { ROLES } from "../constants/roles.js";
import { users } from "../models/userSchema.js";
import { signAccessToken } from "../utills/jwt.js";
import { generateOtp, hashOtp } from "../utills/otp.js";
import { sendOtpEmail } from "./mailServices.js";
import { createClerkClient, verifyToken } from "@clerk/backend";
import { redis } from "../config/redis.js";

// const OTP_TTL_MS = 5 * 60 * 1000;
// const RESEND_COOLDOWN_MS = 60 * 1000;
// const MAX_OTP_ATTEMPTS = 5;

const OTP_TTL_SEC = 5 * 60;
const RESEND_COOLDOWN_SEC = 60;
const MAX_OTP_ATTEMPTS = 5;

export class AppError extends Error {
	constructor(message, statusCode = 400) {
		super(message);
		this.statusCode = statusCode;
	}
}

function sanitizeUser(user) {
	if (!user) return null;
	const { passwordHash: _removed, ...safeUser } = user;
	return safeUser;
}

function otpKeys(identifier, purpose) {
	const id = identifier.trim().toLowerCase();
	return {
		otpKey: `otp:${purpose}:${id}`,
		cooldownKey: `otp:cooldown:${purpose}:${id}`,
		attemptsKey: `otp:attempts:${purpose}:${id}`,
	};
}

async function sendOtpNotification({ identifier, otp, purpose }) {
	// Replace with SMS provider (Twilio / MSG91) when identifier is a phone number
	if (process.env.NODE_ENV !== "production") {
		console.log(`[SceneQ OTP] (${purpose}) ${identifier} -> ${otp}`);
	}
	if (identifier.includes("@")) {
		await sendOtpEmail({ to: identifier, otp, purpose });
	}
}

async function issueOtp(identifier, purpose) {
	// const normalized = identifier.trim().toLowerCase();
	// const now = new Date();

	// // Enforce 60-second resend cooldown per (identifier, purpose)
	// const [latest] = await db
	// 	.select()
	// 	.from(otpTokens)
	// 	.where(
	// 		and(
	// 			eq(otpTokens.identifier, normalized),
	// 			eq(otpTokens.purpose, purpose),
	// 			isNull(otpTokens.consumedAt),
	// 		),
	// 	)
	// 	.orderBy(desc(otpTokens.createdAt))
	// 	.limit(1);

	// if (latest) {
	// 	const elapsed = now.getTime() - new Date(latest.lastSentAt).getTime();
	// 	if (elapsed < RESEND_COOLDOWN_MS) {
	// 		const waitSeconds = Math.ceil((RESEND_COOLDOWN_MS - elapsed) / 1000);
	// 		throw new AppError(
	// 			`Please wait ${waitSeconds}s before requesting another OTP.`,
	// 			429,
	// 		);
	// 	}

	// 	// Invalidate previous unconsumed OTPs for this flow
	// 	await db
	// 		.update(otpTokens)
	// 		.set({ consumedAt: now })
	// 		.where(
	// 			and(
	// 				eq(otpTokens.identifier, normalized),
	// 				eq(otpTokens.purpose, purpose),
	// 				isNull(otpTokens.consumedAt),
	// 			),
	// 		);
	// }

	// // Generate and store hashed OTP
	// const otp = generateOtp(6);
	// const expiresAt = new Date(now.getTime() + OTP_TTL_MS);

	// const [inserted] = await db
	// 	.insert(otpTokens)
	// 	.values({
	// 		identifier: normalized,
	// 		purpose,
	// 		otpHash: hashOtp(otp),
	// 		attempts: 0,
	// 		lastSentAt: now,
	// 		expiresAt,
	// 	})
	// 	.returning();

	// try {
	// 	await sendOtpNotification({ identifier: normalized, otp, purpose });
	// } catch {
	// 	await db.delete(otpTokens).where(eq(otpTokens.id, inserted.id));
	// 	throw new AppError("Failed to send OTP email. Please try again.", 502);
	// }

	// return { expiresAt };

	const normalized = identifier.trim().toLowerCase();
	const { otpKey, cooldownKey, attemptsKey } = otpKeys(normalized, purpose);

	// atomic 60sec resend cooldown check
	const acquired = await redis.set(cooldownKey, "1", {
		nx: true,
		ex: RESEND_COOLDOWN_SEC,
	});
	if (!acquired) {
		const waitSeconds = Math.max(1, await redis.ttl(cooldownKey));
		throw new AppError(
			`Please wait ${waitSeconds}s before requesting another OTP.`,
			429,
		);
	}

	const otp = generateOtp(6);
	const expiresAt = new Date(Date.now() + OTP_TTL_SEC * 1000);

	// Store hashed OTP + reset attempts counter (auto-expires after 5 min)
	await Promise.all([
		redis.set(otpKey, { otpHash: hashOtp(otp) }, { ex: OTP_TTL_SEC }),
		redis.set(attemptsKey, 0, { ex: OTP_TTL_SEC }),
	]);

	try {
		await sendOtpNotification({ identifier: normalized, otp, purpose });
	} catch {
		// roll back all 3 keys if email fails so user can retry immediately
		await redis.del(otpKey, cooldownKey, attemptsKey);
		throw new AppError("Failed to send OTP email. Please try again.", 502);
	}

	return { expiresAt };
}

export async function signup({ name, email, phone, password }) {
	const normalizedEmail = email.trim().toLowerCase();
	const normalizedPhone = phone?.trim() || null;

	const conditions = [eq(users.email, normalizedEmail)];
	if (normalizedPhone) conditions.push(eq(users.phone, normalizedPhone));

	const [existing] = await db
		.select()
		.from(users)
		.where(or(...conditions))
		.limit(1);

	if (existing && existing.isVerified) {
		throw new AppError(
			"An account with this email or phone already exists.",
			409,
		);
	}

	const passwordHash = await bcrypt.hash(password, 12);

	let user;
	if (existing && !existing.isVerified) {
		const [updated] = await db
			.update(users)
			.set({
				name: name.trim(),
				email: normalizedEmail,
				phone: normalizedPhone,
				passwordHash,
				updatedAt: new Date(),
			})
			.where(eq(users.id, existing.id))
			.returning();
		user = updated;
	} else {
		const [created] = await db
			.insert(users)
			.values({
				name: name.trim(),
				email: normalizedEmail,
				phone: normalizedPhone,
				passwordHash,
				role: ROLES.USER,
				isVerified: false,
			})
			.returning();
		user = created;
	}

	const { expiresAt } = await issueOtp(normalizedEmail, "SIGNUP");

	return {
		message: "Signup initiated. Please verify the OTP sent to your email.",
		identifier: normalizedEmail,
		expiresAt,
		user: sanitizeUser(user),
	};
}

export async function login({ email, password }) {
	const normalizedEmail = email.trim().toLowerCase();

	const [user] = await db
		.select()
		.from(users)
		.where(eq(users.email, normalizedEmail))
		.limit(1);

	if (!user || !user.passwordHash) {
		throw new AppError("Invalid email or password.", 401);
	}

	if (!user.isActive) {
		throw new AppError("Your account has been deactivated.", 403);
	}

	const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
	if (!isPasswordValid) {
		throw new AppError("Invalid email or password.", 401);
	}

	const purpose = user.isVerified ? "LOGIN" : "SIGNUP";
	const { expiresAt } = await issueOtp(normalizedEmail, purpose);

	return {
		message: "OTP sent. Please verify to complete login.",
		identifier: normalizedEmail,
		purpose,
		expiresAt,
	};
}

export async function verifyOtp({ identifier, purpose, otp }) {
	const normalized = identifier.trim().toLowerCase();
	const now = new Date();
	const { otpKey, cooldownKey, attemptsKey } = otpKeys(normalized, purpose);

	const record = await redis.get(otpKey);
	if (!record) {
		throw new AppError(
			"No active or valid OTP found. Please request a new one.",
			400,
		);
	}

	const attempts = Number((await redis.get(attemptsKey)) || 0);
	if (attempts >= MAX_OTP_ATTEMPTS) {
		await redis.del(otpKey, attemptsKey);
		throw new AppError(
			"Maximum OTP attempts exceeded. Request a new OTP.",
			429,
		);
	}

	if (hashOtp(otp.trim()) !== record.otpHash) {
		const updatedAttempts = await redis.incr(attemptsKey);
		if (updatedAttempts >= MAX_OTP_ATTEMPTS) {
			await redis.del(otpKey, attemptsKey);
			throw new AppError(
				"Maximum OTP attempts exceeded. Request a new OTP.",
				429,
			);
		}
		throw new AppError("Invalid OTP.", 400);
	}

	// Consume OTP immediately
	await redis.del(otpKey, cooldownKey, attemptsKey);

	const [user] = await db
		.select()
		.from(users)
		.where(or(eq(users.email, normalized), eq(users.phone, normalized)))
		.limit(1);

	if (!user) {
		throw new AppError("User not found.", 404);
	}

	let finalUser = user;
	if (!user.isVerified) {
		const [verifiedUser] = await db
			.update(users)
			.set({ isVerified: true, updatedAt: now })
			.where(eq(users.id, user.id))
			.returning();
		finalUser = verifiedUser;
	}

	const accessToken = signAccessToken(finalUser);

	return {
		message: "OTP verified successfully.",
		accessToken,
		user: sanitizeUser(finalUser),
	};
}

export async function resendOtp({ identifier, purpose }) {
	const normalized = identifier.trim().toLowerCase();

	const [user] = await db
		.select()
		.from(users)
		.where(or(eq(users.email, normalized), eq(users.phone, normalized)))
		.limit(1);

	if (!user) {
		throw new AppError("No account found for this email or phone.", 404);
	}

	if (purpose === "SIGNUP" && user.isVerified) {
		throw new AppError("Account is already verified. Please log in.", 400);
	}

	const { expiresAt } = await issueOtp(normalized, purpose);

	return {
		message: "A new OTP has been sent.",
		identifier: normalized,
		purpose,
		expiresAt,
	};
}

// OAUTH sync

const clerkClient = createClerkClient({
	secretKey: process.env.CLERK_SECRET_KEY,
});

export async function oauthSync(bearerHeader) {
	const token = bearerHeader?.startsWith("Bearer ")
		? bearerHeader.slice(7).trim()
		: null;

	if (!token) throw new AppError("Missing Clerk authorization token.", 401);

	let payload;
	try {
		payload = await verifyToken(token, {
			secretKey: process.env.CLERK_SECRET_KEY,
		});
	} catch {
		throw new AppError("Invalid or expired Clerk token.", 401);
	}

	const clerkUser = await clerkClient.users.getUser(payload.sub);
	const primaryEmail =
		clerkUser.emailAddresses.find(
			(e) => e.id === clerkUser.primaryEmailAddressId,
		)?.emailAddress || clerkUser.emailAddresses[0]?.emailAddress;

	if (!primaryEmail) {
		throw new AppError("Google account has no verified email.", 400);
	}

	const normalizedEmail = primaryEmail.trim().toLowerCase();
	const fullName =
		[clerkUser.firstName, clerkUser.lastName].filter(Boolean).join(" ") ||
		normalizedEmail.split("@")[0];

	let [user] = await db
		.select()
		.from(users)
		.where(eq(users.email, normalizedEmail))
		.limit(1);

	if (!user) {
		const [created] = await db
			.insert(users)
			.values({
				name: fullName,
				email: normalizedEmail,
				profilePicture: clerkUser.imageUrl || null,
				role: ROLES.USER,
				isVerified: true,
			})
			.returning();
		user = created;
	} else if (
		!user.isVerified ||
		(!user.profilePicture && clerkUser.imageUrl)
	) {
		const [updated] = await db
			.update(users)
			.set({
				isVerified: true,
				profilePicture: user.profilePicture || clerkUser.imageUrl || null,
				updatedAt: new Date(),
			})
			.where(eq(users.id, user.id))
			.returning();
		user = updated;
	}

	return {
		accessToken: signAccessToken(user),
		user: sanitizeUser(user),
	};
}
