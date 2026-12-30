import { API_BASE_URL } from "../utils/constants";

export async function searchShowsApi({ q = "", cityId, category, limit = 20 }) {
	const params = new URLSearchParams({ q, limit: String(limit) });
	if (cityId) params.set("cityId", cityId);
	if (category && category !== "all") params.set("category", category);

	const res = await fetch(`${API_BASE_URL}/search/shows?${params}`);
	if (!res.ok) throw new Error(`Show search failed (${res.status})`);

	const data = await res.json();
	return Array.isArray(data.shows) ? data.shows : [];
}

export async function searchCitiesApi({ q = "", lat, lng, limit = 20 }) {
	const params = new URLSearchParams({ q, limit: String(limit) });
	if (lat !== undefined && lng !== undefined) {
		params.set("lat", String(lat));
		params.set("lng", String(lng));
	}

	const res = await fetch(`${API_BASE_URL}/search/cities?${params}`);
	if (!res.ok) throw new Error(`City search failed (${res.status})`);

	const data = await res.json();
	return Array.isArray(data.cities) ? data.cities : [];
}
