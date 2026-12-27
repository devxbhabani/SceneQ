import mongoose from "mongoose";

export async function connectMongo() {
	if (!process.env.MONGO_URI) {
		console.warn("[Mongo DB] MONGO_URI is missing in env ");
		return;
	}
	await mongoose.connect(process.env.MONGO_URI);
	console.log("[Mongo DB] connected successfully...");
}
