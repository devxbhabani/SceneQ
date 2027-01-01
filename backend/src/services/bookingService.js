import { and, asc, eq, gte, lte } from "drizzle-orm";
import { db } from "../config/db.js";
import { cities, shows } from "../models/showSchema.js";
import {
	showSessions,
	ticketTiers,
	venues,
} from "../models/venueBookingSchema.js";

// Helper: "01:30 PM" -> 810 minutes since midnight
function parseTimeToMinutes(timeStr = "") {
	const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
	if (!match) return 0;
	let hours = Number(match[1]);
	const minutes = Number(match[2]);
	const period = match[3].toUpperCase();
	if (period === "PM" && hours !== 12) hours += 12;
	if (period === "AM" && hours === 12) hours = 0;
	return hours * 60 + minutes;
}

// helper : distance in km
function getDistanceKm(lat1, lng1, lat2, lng2) {
	if (lat1 == null || lng1 == null || lat2 == null || lng2 == null) {
		return undefined;
	}
	const toRad = (deg) => (deg * Math.PI) / 180;
	const R = 6371;
	const dLat = toRad(lat2 - lat1);
	const dLng = toRad(lng2 - lng1);

	const a =
		Math.sin(dLat / 2) ** 2 +
		Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
	return Number(
		(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(1),
	);
}

function matchesTimeSlot(timeStr, timeSlot) {
	if (!timeSlot) return true;
	const mins = parseTimeToMinutes(timeStr);
	if (timeSlot === "morning") return mins < 12 * 60;
	if (timeSlot === "afternoon") return mins >= 12 * 60 && mins < 16 * 60;
	if (timeSlot === "evening") return mins >= 16 * 60 && mins < 19 * 60;
	if (timeSlot === "night") return mins >= 19 * 60;
	return true;
}

//available seats, format/language filters options for movies
export async function getShowsDates(showId, cityId) {
	const conditions = [eq(showSessions.showId, showId)];
	if (cityId) conditions.push(eq(showSessions.cityId, cityId));

	const rows = await db
		.select({
			sessionDate: showSessions.sessionDate,
			format: showSessions.format,
			language: showSessions.language,
			minPrice: showSessions.minPrice,
			maxPrice: showSessions.maxPrice,
		})
		.from(showSessions)
		.where(and(...conditions))
		.orderBy(asc(showSessions.sessionDate));

	const dateSet = new Set();
	const formatSet = new Set();
	let min = Infinity;
	let max = 0;

	for (const r of rows) {
		dateSet.add(r.sessionDate);
		const label = [r.language, r.format].filter(Boolean).join(" - ");
		if (label) formatSet.add(label);
		if (r.minPrice < min) min = r.minPrice;
		if (r.maxPrice > max) max = r.maxPrice;
	}

	return {
		dates: [...dateSet],
		formats: [...formatSet],
		priceRange: rows.length ? { min, max } : { min: 0, max: 0 },
	};
}

//movies: venues grouped with thir filtered showtimes for a given date
export async function getShowSessions({
	showId,
	cityId,
	date,
	format,
	priceMax,
	timeSlot,
	sort = "distance",
	q = "",
	lat,
	lng,
}) {
	const conditions = [eq(showSessions.showId, showId)];
	if (cityId) conditions.push(eq(showSessions.cityId, cityId));
	if (date) conditions.push(eq(showSessions.sessionDate, date));
	if (priceMax) conditions.push(lte(showSessions.minPrice, Number(priceMax)));

	const rows = await db
		.select({
			session: showSessions,
			venue: venues,
		})
		.from(showSessions)
		.innerJoin(venues, eq(showSessions.venueId, venues.id))
		.where(and(...conditions));

	const search = q.trim().toLowerCase();
	const userLat = lat !== undefined ? Number(lat) : null;
	const userLng = lng !== undefined ? Number(lng) : null;

	const venueMap = new Map();

	for (const { session, venue } of rows) {
		//filter by venue name seach
		if (search && !venue.name.toLowerCase().includes(search)) continue;

		// filter by language, format, label
		const combinedLabel = [session.language, session.format]
			.filter(Boolean)
			.join(" - ");
		if (
			format &&
			combinedLabel.toLowerCase() !== format.toLowerCase() &&
			session.format.toLowerCase() !== format.toLowerCase()
		) {
			continue;
		}

		//filter by time of day
		if (!matchesTimeSlot(session.startTime, timeSlot)) continue;

		if (!venueMap.has(venue.id)) {
			venueMap.set(venue.id, {
				id: venue.id,
				name: venue.name,
				address: venue.address,
				logoUrl: venue.logoUrl,
				cancellable: venue.cancellable,
				hasMTicket: venue.hasMTicket,
				hasFnb: venue.hasFnb,
				info: venue.info,
				distanceKm:
					userLat !== null && userLng !== null
						? getDistanceKm(userLat, userLng, venue.lat, venue.lng)
						: undefined,
				minPrice: session.minPrice,
				showtimes: [],
			});
		}

		const group = venueMap.get(venue.id);
		if (session.minPrice < group.minPrice) group.minPrice = session.minPrice;

		group.showtimes.push({
			sessionId: session.id,
			time: session.startTime,
			format: session.format,
			language: session.language,
			subtitles: session.subtitles,
			status: session.status,
			minPrice: session.minPrice,
			maxPrice: session.maxPrice,
			availableSeats: session.availableSeats,
		});
	}

	const venueList = [...venueMap.values()].map((v) => ({
		...v,
		showtimes: v.showtimes.sort(
			(a, b) => parseTimeToMinutes(a.time) - parseTimeToMinutes(b.time),
		),
	}));

	if (sort === "price") {
		venueList.sort((a, b) => a.minPrice - b.minPrice);
	} else if (sort === "distance") {
		venueList.sort(
			(a, b) => (a.distanceKm ?? Infinity) - (b.distanceKm ?? Infinity),
		);
	} else {
		venueList.sort((a, b) => a.name.localeCompare(b.name));
	}

	return venueList;
}

// comedy / multicity tours
export async function getShowVenues(showId) {
	const today = new Date().toISOString().slice(0, 10);

	const rows = await db
		.select({
			session: showSessions,
			venue: venues,
			city: cities,
		})
		.from(showSessions)
		.innerJoin(venues, eq(showSessions.venueId, venues.id))
		.innerJoin(cities, eq(showSessions.cityId, cities.id))
		.where(
			and(
				eq(showSessions.showId, showId),
				gte(showSessions.sessionDate, today),
			),
		)
		.orderBy(asc(cities.name), asc(showSessions.sessionDate));

	const cityMap = new Map();
	for (const { session, venue, city } of rows) {
		if (!cityMap.has(city.id)) {
			cityMap.set(city.id, {
				cityId: city.id,
				cityName: city.name,
				sessions: [],
			});
		}
		cityMap.get(city.id).sessions.push({
			sessionId: session.id,
			venueId: venue.id,
			venueName: venue.name,
			address: venue.address,
			date: session.sessionDate,
			time: session.startTime,
			status: session.status,
			minPrice: session.minPrice,
			info: venue.info,
		});
	}

	return [...cityMap.values()];
}

//  Concerts / Step 2 of Comedy: session details + ticket tiers
const UUID_RE =
	/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function getSessionTiers(sessionId) {
	if (!UUID_RE.test(sessionId)) return null;

	const [row] = await db
		.select({
			session: showSessions,
			venue: venues,
			city: cities,
			show: {
				id: shows.id,
				title: shows.title,
				category: shows.category,
			},
		})
		.from(showSessions)
		.innerJoin(venues, eq(showSessions.venueId, venues.id))
		.innerJoin(cities, eq(showSessions.cityId, cities.id))
		.innerJoin(shows, eq(showSessions.showId, shows.id))
		.where(eq(showSessions.id, sessionId))
		.limit(1);

	if (!row) return null;

	const tiers = await db
		.select()
		.from(ticketTiers)
		.where(eq(ticketTiers.sessionId, sessionId))
		.orderBy(asc(ticketTiers.sortOrder), asc(ticketTiers.price));

	return {
		session: {
			id: row.session.id,
			showId: row.show.id,
			showTitle: row.show.title,
			category: row.show.category,
			venueId: row.venue.id,
			venueName: row.venue.name,
			cityName: row.city.name,
			date: row.session.sessionDate,
			time: row.session.startTime,
			status: row.session.status,
		},
		tiers,
	};
}
