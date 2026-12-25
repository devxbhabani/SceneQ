import * as catalogMetaServices from "../services/catalogMetaServices.js";

export async function getCatalogMeta(req, res) {
	try {
		const meta = await catalogMetaServices.getCatalogMeta();
		return res.status(200).json({ status: "success", ...meta });
	} catch (error) {
		return res.status(500).json({ status: "error", message: error.message });
	}
}
