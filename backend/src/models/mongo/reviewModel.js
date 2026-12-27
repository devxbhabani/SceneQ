import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
	{
		showId: { type: String, required: true, index: true },
		userId: { type: String, required: true },
		userName: { type: String, required: true, trim: true },
		userAvatar: { type: String, default: "" },
		rating: { type: Number, required: true, min: 1, max: 5 },
		title: { type: String, trim: true, maxlength: 120, default: "" },
		comment: { type: String, required: true, trim: true, maxlength: 1200 },
		helpfulCount: { type: Number, default: 0 },
	},
	{ timestamps: true },
);

reviewSchema.index({ showId: 1, userId: 1 }, { unique: true });

export const Review = mongoose.model("Review", reviewSchema);
