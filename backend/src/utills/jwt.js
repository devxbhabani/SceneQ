import jwt from "jsonwebtoken";

export function signAccessToken(user) {
	return jwt.sign(
		{
			sub: user.id,
			role: user.role,
			email: user.email,
		},
		process.env.JWT_SECRET,
		{ expiresIn: "7d" },
	);
}
