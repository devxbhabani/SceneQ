import jwt from "jsonwebtoken";
import { eq } from "drizzle-orm";
import { db } from "../config/db.js";
import { users } from "../models/userSchema.js";

export async function requireAuth(req, res, next) {
	const header = req.headers.authorization;
	const token = header?.startsWith("Bearer ") ? header.slice(7).trim() : null;

	if (!token) {
		return res
			.status(401)
			.json({ status: "error", message: "Authorization Required" });
	}

	try {
		const payload = jwt.verify(token, process.env.JWT_SECRET);

		const [user] = await db
			.select({
				id: users.id,
				name: users.name,
				email: users.email,
				role: users.role,
				profilePicture: users.profilePicture,
				isActive: users.isActive,
			})
			.from(users)
			.where(eq(users.id, payload.sub))
			.limit(1);

		if (!users || !user.isActive) {
			return res
				.status(401)
				.json({ status: "error", messsage: "User not found or active" });
		}

		res.user = user;
		next();
	} catch (error) {
		return res
			.status(401)
			.json({ status: "error", message: "Invalid or expired token" });
	}
}
