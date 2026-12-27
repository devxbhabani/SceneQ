import mongoose from "mongoose";

const personSchema = new mongoose.Schema(
	{
		name: { type: String, required: true, trim: true },
		role: {
			type: String,
			required: true,
			trim: true,
		},
		character: {
			type: String,
			enum: ["CUST", "CREW", "ARTIST", "COMEDIAN", "HOST"],
			default: "CAST",
		},
		avatar: { type: String, default: "" },
		bio: { type: String },
	},
	{ _id: false },
);

const eventDetailsSchema = new mongoose.Schema(
	{
		showId: { type: String, required: true, unique: true, index: true },
		tagline: { type: String, default: "" },
		synopsis: { type: String, default: "" },
		bannerImage: { trype: String, default: "" },
		trailerUrl: { trype: String, default: "" },
		gallaery: { type: [String], default: [] },
		highlights: { type: [String], default: [] },
		terms: { type: [String], default: [] },
		faqs: {
			type: [{ question: String, answer: String }],
			default: [],
		},
		castAndCrew: { type: [personSchema], default: [] },
		metadata: {
			type: mongoose.Schema.Types.Mixed,
			default: {},
		},
		ratingSummary: {
			average: { type: Number, default: 0 },
			count: { type: Number, default: 0 },
		},
	},
	{ timestamps: true },
);

export const EventDetail = mongoose.model("EventDetails", eventDetailsSchema);
