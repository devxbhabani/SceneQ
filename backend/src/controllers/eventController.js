import * as eventDetailServices from "../services/eventDetailService.js";
import { getShowById } from "../services/showServices.js";

export async function getEventDetials(req, res) {
	try {
		const { showId } = req.params;
		const page = Math.max(1, Number(req.query.page)) || 1;
		const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10));

		const data = await eventDetailServices.getFullEventDetails(showId, {
			page,
			limit,
		});

		if (!data) {
			return res
				.status(404)
				.json({ status: "error", message: "Event not Found." });
		}

		return res.status(200).json({ status: "success", ...data });
	} catch (error) {
		return res
			.status(500)
			.json({ status: "error", message: error.message || "Server Error" });
	}
}

export async function createReview(req, res) {
	try {
		const { showId } = req.params;

		const show = await getShowById(showId);
		if (!show) {
			return res
				.status(404)
				.json({ status: "error", message: "Event not found." });
		}

		const { review, ratingSummary } =
			await eventDetailServices.addEventReview({
				showId,
				userId: req.user.id,
				userName: req.user.name,
				userAvatar: req.user.profilePicture || "",
				rating: req.body.rating,
				title: req.body.title,
				comment: req.body.comment,
			});

		return res.status(201).json({
			status: "success",
			message: "Review saved successfully.",
			review,
			ratingSummary,
		});
	} catch (error) {
		return res
			.status(500)
			.json({ status: "error", message: error.message || "Server Error" });
	}
}
