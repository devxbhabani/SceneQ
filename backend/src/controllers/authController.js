import * as authService from "../services/authServices.js";

function withAuthHandler(serviceFn, successStatus = 200) {
	return async (req, res) => {
		try {
			const data = await serviceFn(req.body);
			return res.status(successStatus).json({ status: "success", ...data });
		} catch (err) {
			const statusCode = err.statusCode || 500;
			return res.status(statusCode).json({
				status: "error",
				message:
					statusCode === 500 && process.env.NODE_ENV === "production"
						? "Internal server error"
						: err.message || "Internal server error",
			});
		}
	};
}

export const signup = withAuthHandler(authService.signup, 201);
export const login = withAuthHandler(authService.login, 200);
export const verifyOtp = withAuthHandler(authService.verifyOtp, 200);
export const resendOtp = withAuthHandler(authService.resendOtp, 200);

export async function oauthSync(req, res) {
	try {
		const data = await authService.oauthSync(req.headers.authorization);
		return res.status(200).json({ status: "success", ...data });
	} catch (error) {
		return res.status(error.statusCode || 500).json({
			status: "error",
			message: error.message || "OAuth sync failed",
		});
	}
}
