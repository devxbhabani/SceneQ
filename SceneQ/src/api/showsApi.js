import {
	SHOWS,
	CATEGORIES,
	CURATED_COLLECTIONS,
	HERO_SPOTLIGHTS,
	QUICK_FILTERS,
	UPCOMING_DROPS,
} from "../data/shows";
import { CITIES } from "../data/cities";

import { API_BASE_URL } from "../utils/constants";

const FALLBACK_CATALOG_META = {
	categories: CATEGORIES,
	curatedCollections: CURATED_COLLECTIONS,
	heroSpotlights: HERO_SPOTLIGHTS,
	quickFilters: QUICK_FILTERS,
	upcomingDrops: UPCOMING_DROPS,
};

async function request(path, options = {}) {
	const response = await fetch(`${API_BASE_URL}${path}`, {
		headers: {
			"Content-Type": "application/json",
			...(options.headers || {}),
		},
		...options,
	});

	if (!response.ok) {
		throw new Error(`API request failed (${response.status})`);
	}

	return response.json();
}

export async function fetchCities() {
	try {
		const data = await request("/cities");
		return Array.isArray(data.cities) ? data.cities : CITIES;
	} catch {
		return CITIES;
	}
}

export async function fetchShows(params = {}) {
	const query = new URLSearchParams(params).toString();
	const suffix = query ? `?${query}` : "";
	try {
		const data = await request(`/shows${suffix}`);
		return Array.isArray(data.shows) ? data.shows : SHOWS;
	} catch {
		return SHOWS;
	}
}

export async function fetchShowsById(id) {
	const data = await request(`/shows/${id}`);
	return data.show;
}

export async function fetchCatalogMeta() {
	try {
		const data = await request("/catalog=meta");
		return {
			categories: Array.isArray(data.categories)
				? data.categories
				: CATEGORIES,
			curatedCollections: Array.isArray(data.curatedCollections)
				? data.curatedCollections
				: CURATED_COLLECTIONS,
			heroSpotlights: Array.isArray(data.heroSpotlights)
				? data.heroSpotlights
				: HERO_SPOTLIGHTS,
			quickFilters: Array.isArray(data.quickFilters)
				? data.quickFilters
				: QUICK_FILTERS,
			upcomingDrops: Array.isArray(data.upcomingDrops)
				? data.upcomingDrops
				: UPCOMING_DROPS,
		};
	} catch {
		return FALLBACK_CATALOG_META;
	}
}

export async function createBooking(payload) {
	try {
		return await request("/bookings", {
			method: "POST",
			body: JSON.stringify(payload),
		});
	} catch {
		return payload;
	}
}

export async function submitPartnerShow(payload) {
	try {
		return await request("/partner-shows", {
			method: "POST",
			body: JSON.stringify(payload),
		});
	} catch {
		return { ok: true, ...payload };
	}
}
