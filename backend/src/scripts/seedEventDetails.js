import "../config/env.js";
import mongoose from "mongoose";
import { connectMongo } from "../config/mongo.js";
import { EventDetail } from "../models/mongo/eventDetailModel.js";

const EVENT_DETAILS = [
	{
		showId: "crimson-horizon-imax",
		tagline: "Beyond the event horizon, silence screams.",
		synopsis:
			"Two orbital surveyors stranded past a collapsing binary star race against dwindling oxygen to beam back humanity's only survival window.",
		bannerImage: "/images/hero-cinema.jpg",
		highlights: [
			"Shot on IMAX 70mm",
			"Dolby Atmos Spatial Mix",
			"Director Q&A Opening Night",
		],
		terms: [
			"Arrive 20 minutes early for IMAX trailers.",
			"Outside food is not permitted.",
		],
		faqs: [
			{
				question: "Are subtitles available?",
				answer: "Yes, English subtitles for all screenings.",
			},
		],
		castAndCrew: [
			{
				name: "Vikramaditya Sen",
				role: "Director",
				type: "CREW",
				bio: "Sci-fi filmmaker.",
			},
			{
				name: "Arjun Rao",
				role: "Lead Actor",
				character: "Cmdr. Kabir",
				type: "CAST",
			},
			{
				name: "Meera Nair",
				role: "Lead Actor",
				character: "Dr. Ananya",
				type: "CAST",
			},
		],
	},
	{
		showId: "aurora-echo-tour",
		tagline: "One night. 360° stadium sound.",
		synopsis:
			"Prateek Kuhad & The Midnight Collective perform their biggest arena tour yet.",
		bannerImage: "/images/hero-concert.jpg",
		highlights: [
			"360° LED Stage",
			"Synchronized Wristbands",
			"Artisanal Food Village",
		],
		castAndCrew: [
			{ name: "Prateek Kuhad", role: "Headliner", type: "ARTIST" },
			{
				name: "The Midnight Collective",
				role: "Live Band & Visuals",
				type: "ARTIST",
			},
		],
		metadata: { gatesOpen: "5:30 PM", expectedDuration: "3h 30m" },
	},
];

async function seed() {
	await connectMongo();
	for (const detail of EVENT_DETAILS) {
		await EventDetail.findOneAndUpdate(
			{ showId: detail.showId },
			{ $set: detail },
			{ upsert: true, new: true },
		);
	}
	console.log(`Seeded ${EVENT_DETAILS.length} event detail docs.`);
	await mongoose.disconnect();
}

seed().catch((err) => {
	console.error(err);
	process.exit(1);
});
