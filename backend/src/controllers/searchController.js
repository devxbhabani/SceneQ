import {
	searchShowsAlgolia,
	searchCitiesAlgolia,
} from "../services/searchService.js";

export async function searchShows(req, res, next) {
	try {
		const { q = "", cityId, category, limit = 20 } = req.query;
		const shows = await searchShowsAlgolia({ q, cityId, category, limit });
		res.json({
			status: "success",
			shows: shows.map((s) => ({
				...s,
				cities: s.cities || s.cityIds || [],
			})),
		});
	} catch (error) {
		next(error);
	}
}

export async function searchCities(req, res, next) {
	try {
		const { q = "", lat, lng, limit = 20 } = req.query;
		const cities = await searchCitiesAlgolia({ q, lat, lng, limit });
		res.json({ status: "success", cities });
	} catch (error) {
		next(error);
	}
}
