import "../config/env.js";
import { db } from "../config/db.js";
import { cities, showCities, shows, showTimes } from "../models/showSchema.js";
import { CITIES } from "../../../SceneQ/src/data/cities.js";
import { SHOWS } from "../../../SceneQ/src/data/shows.js";

async function seed() {
	console.log("Seeding cities...");
	for (const city of CITIES) {
		await db
			.insert(cities)
			.values({
				id: city.id,
				name: city.name,
				tag: city.tag,
				popular: city.popular,
				lat: city.lat,
				lng: city.lng,
			})
			.onConflictDoUpdate({
				target: cities.id,
				set: {
					name: city.name,
					tag: city.tag,
					popular: city.popular,
					lat: city.lat,
					lng: city.lng,
				},
			});
	}

	console.log("Seeding shows, city links, and showtimes...");
	for (const show of SHOWS) {
		const {
			cities: showCityIds = [],
			showtimes: times = [],
			...showRow
		} = show;

		await db
			.insert(shows)
			.values({ ...showRow, isActive: true })
			.onConflictDoUpdate({
				target: shows.id,
				set: { ...showRow, updatedAt: new Date() },
			});

		for (const cityId of showCityIds) {
			await db
				.insert(showCities)
				.values({ showId: show.id, cityId })
				.onConflictDoNothing();
		}

		for (const st of times) {
			await db
				.insert(showTimes)
				.values({
					id: st.id,
					showId: show.id,
					venue: st.venue,
					time: st.time,
					format: st.format,
				})
				.onConflictDoUpdate({
					target: showTimes.id,
					set: { venue: st.venue, time: st.time, format: st.format },
				});
		}
	}

	console.log(
		`Seed complete: ${CITIES.length} cities, ${SHOWS.length} shows.`,
	);
}

seed()
	.then(() => process.exit(0))
	.catch((err) => {
		console.error("Seed failed:", err);
		process.exit(1);
	});
