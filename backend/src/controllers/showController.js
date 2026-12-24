import * as showServices from "../services/showServices.js";

export async function listCities(req, res) {
	try {
		const data = await showServices.getAllCities();
		return res.status(200).json({ status: "success", cities: data });
	} catch (error) {
		return res.status(500).json({ status: "error", message: error.message });
	}
}

export async function listShows(req, res) {
	try {
		const data = await showServices.getShows(req.query);
		return res
			.status(200)
			.json({ status: "success", count: data.length, shows: data });
	} catch (error) {
		return res.status(500).json({ status: "error", message: error.message });
	}
}

export async function getShow(req, res) {
	try {
		const show = await showServices.getShowById(req.params.id);
		if (!show) {
			return res
				.status(404)
				.json({ status: "error", message: "Show not found." });
		}
		return res.status(200).json({ status: "success", show });
	} catch (error) {
		return res.status(500).json({ status: "error", message: error.message });
	}
}
