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
