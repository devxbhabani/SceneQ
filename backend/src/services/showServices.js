import { and, eq, inArray, lte } from "drizzle-orm";
import { db } from "../config/db.js";
import { cities, showCities, shows, showTimes } from "../models/showSchema.js";

async function hydrateShows(showRows) {
	if (showRows.length === 0) return [];
	const showIds = showRows.map((s) => s.id);

	const [cityLinks, timeRows] = await Promise.all([
		db.select().from(showCities).where(inArray(showCities.showId, showIds)),
		db.select().from(showTimes).where(inArray(showTimes.showId, showIds)),
	]);

	const citiesByShow = new Map();
	for (const link of cityLinks) {
		const list = citiesByShow.get(link.showId) || [];
		list.push(link.cityId);
		citiesByShow.set(link.showId, list);
	}

	const timesByShow = new Map();
	for (const st of timeRows) {
		const list = timesByShow.get(st.showId) || [];
		list.push({
			id: st.id,
			venue: st.venue,
			time: st.time,
			format: st.format,
		});
		timesByShow.set(st.showId, list);
	}

	return showRows.map((row) => ({
		...row,
		cities: citiesByShow.get(row.id) || [],
		showtimes: timesByShow.get(row.id) || [],
	}));
}

export async function getAllCities() {
	return db.select().from(cities);
}

export async function getShows(filters = {}) {
	const conditions = [eq(shows.isActive, true)];

	if (filters.category && filters.category !== "all") {
		conditions.push(eq(shows.category, filters.category));
	}
	if (filters.dateTag) {
		conditions.push(eq(shows.dateTag, filters.dateTag));
	}
	if (filters.imax === "true") {
		conditions.push(eq(shows.isImax, true));
	}
	if (filters.sellingFast === "true") {
		conditions.push(eq(shows.sellingFast, true));
	}
	if (
		filters.maxPrice !== undefined &&
		filters.maxPrice !== "" &&
		Number.isFinite(Number(filters.maxPrice))
	) {
		conditions.push(lte(shows.price, Number(filters.maxPrice)));
	}

	const rows = await db
		.select()
		.from(shows)
		.where(and(...conditions));
	let hydrated = await hydrateShows(rows);

	if (filters.city) {
		const cityId = filters.city.trim().toLowerCase();
		hydrated = hydrated.filter((s) => s.cities.includes(cityId));
	}

	if (filters.search) {
		const q = filters.search.trim().toLowerCase();
		hydrated = hydrated.filter(
			(s) =>
				s.title.toLowerCase().includes(q) ||
				s.genre.toLowerCase().includes(q) ||
				s.venue.toLowerCase().includes(q) ||
				s.language.toLowerCase().includes(q),
		);
	}
	return hydrated;
}

export async function getShowById(id) {
	const [row] = await db
		.select()
		.from(shows)
		.where(and(eq(shows.id, id), eq(shows.isActive, true)))
		.limit(1);

	if (!row) return null;
	const [hydrated] = await hydrateShows([row]);
	return hydrated;
}
