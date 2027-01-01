import {
	getSessionTiers,
	getShowsDates,
	getShowSessions,
	getShowVenues,
} from "../services/bookingService.js";

export async function fetchShowDates(req, res, next) {
	try {
		const { showId } = req.params;
		const { cityId } = req.query;
		const data = await getShowsDates(showId, cityId);
		res.json({ status: "success", ...data });
	} catch (error) {
		next(error);
	}
}

export async function fetchShowSessions(req, res, next) {
	try {
		const { showId } = req.params;
		const { cityId, date, format, priceMax, timeSlot, sort, q, lat, lng } =
			req.query;
		const venues = await getShowSessions({
			showId,
			cityId,
			date,
			format,
			priceMax,
			timeSlot,
			sort,
			q,
			lat,
			lng,
		});
		res.json({ status: "success", venues });
	} catch (error) {
		next(error);
	}
}

export async function fetchSessionTiers(req, res, next) {
	try {
		const { sessionId } = req.params;
		const result = await getSessionTiers(sessionId);
		if (!result) {
			return res
				.status(404)
				.json({ status: "error", message: "Session not found." });
		}
		res.json({ status: "success", ...result });
	} catch (error) {
		next(error);
	}
}

export async function fetchShowVenues(req, res, next) {
	try {
		const { showId } = req.params;
		const cities = await getShowVenues(showId);
		res.json({ status: "success", cities });
	} catch (error) {
		next(error);
	}
}
