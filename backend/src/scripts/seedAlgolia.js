import "../config/env.js";
import mongoose from "mongoose";
import { db } from "../config/db.js";
import { connectMongo } from "../config/mongo.js";
import { algoliaAdmin, SHOWS_INDEX, CITIES_INDEX } from "../config/algolia.js";
import { cities, shows, showCities } from "../models/showSchema.js";
import { EventDetail } from "../models/mongo/eventDetailModel.js";

async function seedAlgolia() {
	if (!algoliaAdmin) {
		throw new Error("Missing ALGOLIA_APP_ID or ALGOLIA_ADMIN_KEY in .env");
	}

	await connectMongo();

	const [allShows, allShowCities, allCities, allDetails] = await Promise.all([
		db.select().from(shows),
		db.select().from(showCities),
		db.select().from(cities),
		EventDetail.find({}, { showId: 1, castAndCrew: 1 }).lean(),
	]);

	// Map showId -> cityIds[]
	const cityMap = new Map();
	for (const row of allShowCities) {
		if (!cityMap.has(row.showId)) cityMap.set(row.showId, []);
		cityMap.get(row.showId).push(row.cityId);
	}

	// Map showId -> artist/cast names[] from MongoDB
	const artistMap = new Map(
		allDetails.map((d) => [
			d.showId,
			(d.castAndCrew || []).map((p) => p.name),
		]),
	);

	// 1. Configure index settings
	await algoliaAdmin.setSettings({
		indexName: SHOWS_INDEX,
		indexSettings: {
			searchableAttributes: [
				"title",
				"artistNames",
				"venue",
				"genre",
				"language",
				"description",
			],
			attributesForFaceting: [
				"filterOnly(cityIds)",
				"filterOnly(category)",
				"filterOnly(isActive)",
			],
			customRanking: ["desc(rating)"],
		},
	});

	await algoliaAdmin.setSettings({
		indexName: CITIES_INDEX,
		indexSettings: {
			searchableAttributes: ["name", "tag"],
			attributesForFaceting: ["filterOnly(popular)"],
			customRanking: ["desc(popular)"],
		},
	});

	// 2. Push records (every record MUST have objectID in v5)
	const showRecords = allShows.map((s) => ({
		objectID: s.id,
		...s,
		rating: Number(s.rating || 0),
		cityIds: cityMap.get(s.id) || [],
		artistNames: artistMap.get(s.id) || [],
	}));

	const cityRecords = allCities.map((c) => ({
		objectID: c.id,
		id: c.id,
		name: c.name,
		tag: c.tag,
		popular: c.popular,
		lat: c.lat,
		lng: c.lng,
		_geoloc: { lat: c.lat, lng: c.lng }, // Algolia native geo field
	}));

	if (showRecords.length) {
		await algoliaAdmin.saveObjects({
			indexName: SHOWS_INDEX,
			objects: showRecords,
		});
	}

	if (cityRecords.length) {
		await algoliaAdmin.saveObjects({
			indexName: CITIES_INDEX,
			objects: cityRecords,
		});
	}

	console.log(
		`Synced ${showRecords.length} shows and ${cityRecords.length} cities to Algolia.`,
	);
	await mongoose.disconnect();
}

seedAlgolia().catch((err) => {
	console.error(err);
	process.exit(1);
});
