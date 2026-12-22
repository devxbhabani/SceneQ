import { API_BASE_URL } from "../utils/constants.js";

async function postAuth(endpoint, body, token) {
	const res = await fetch(`${API_BASE_URL}/auth${endpoint}`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			...(token ? { Authorization: `Bearer ${token}` } : {}),
		},
		body: JSON.stringify(body),
	});

	const data = await res.json();
	if (!res.ok) throw new Error(data.message || "Authorization Failer.");
	return data;
}

export const signupUser = (payload) => postAuth("/signup", payload);
export const loginUser = (payload) => postAuth("/login", payload);
export const verifyOtp = (payload) => postAuth("/verify-otp", payload);
export const resendOtp = (payload) => postAuth("/resend-otp", payload);
export const syncOAuthUser = (clerkToken) =>
	postAuth("/oauth-sync", {}, clerkToken);
