import { API_BASE_URL } from "../utils/constants";

export async function fetchEventDetails(showId, { page = 1, limit = 10 } = {}) {
	const res = await fetch(
		`${API_BASE_URL}/events/${encodeURIComponent(showId)}/details?page=${page}&limit=${limit}`,
	);

	const data = await res.json();
	if (!res.ok)
		throw new Error(data.message || "Failed to fetch event details.");
	return data;
}

export async function submitEventReview(showId, payload, token) {
	const res = await fetch(
		`${API_BASE_URL}/events/${encodeURIComponent(showId)}/reviews`,
		{
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${token}`,
			},
			body: JSON.stringify(payload),
		},
	);

	const data = await res.json();
	if (!res.ok) throw new Error(data.message || "Failed to submit review.");
	return data;
}
