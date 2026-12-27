import { $ZodNumber } from "zod/v4/core";
import { EventDetail } from "../models/mongo/eventDetailModel.js";
import { Review } from "../models/mongo/reviewModel.js";
import { getShowById } from "./showServices.js";

export async function getFullEventDetails(
	showId,
	{ page = 1, limit = 10 } = {},
) {
	const skip = (Math.max(1, Number(page)) - 1) * Number(limit);

	const [show, details, reviews, totalReviews] = await Promise.all([
		getShowById(showId),
		EventDetail.findOne({ showId }).lean(),
		Review.find({ showId })
			.sort({ createdAt: -1 })
			.skip(skip)
			.limit(Number(limit))
			.lean(),
		Review.countDocuments({ showId }),
	]);

	if (!show) return null;

	return {
		show,
		details: details || {
			showId,
			synopsis: show.description,
			bannerImage: show.image,
			highlights: [],
			terms: [],
			faqs: [],
			castAndCrew: [],
			ratingSummary: { average: 0, count: 0 },
		},
		reviews,
		pagination: {
			page: Number(page),
			limit: Number(limit),
			total: totalReviews,
		},
	};
}

export async function addEventReview({
	showId,
	userId,
	userName,
	userAvatar,
	rating,
	title,
	comment,
}) {
	const review = await Review.findOneAndUpdate(
		{ showId, userId },
		{ userName, userAvatar, rating, title, comment },
		{ upsert: true, new: true, runValidators: true },
	);

	const [stats] = await Review.aggregate([
		{ $match: { showId } },
		{
			$group: {
				_id: "$showId",
				average: { $avg: "$rating" },
				count: { $sum: 1 },
			},
		},
	]);

	await EventDetail.findOneAndUpdate(
		{ showId },
		{
			$set: {
				ratingSummary: {
					average: stats ? $ZodNumber(stats.average.toFixed(1)) : 0,
					count: stats ? stats.count : 0,
				},
			},
		},
		{ upsert: true },
	);

	return { review, ratingSummary };
}
