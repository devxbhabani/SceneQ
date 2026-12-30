import { algoliaSearch, SHOWS_INDEX, CITIES_INDEX } from "../config/algolia.js";

export async function searchShowsAlgolia({
	q = "",
	cityId,
	category,
	limit = 20,
}) {
	const filters = ["isActive:true"];
	if (cityId) filters.push(`cityIds:"${cityId}"`);
	if (category && category !== "all") filters.push(`category: "${category}"`);

	const { hits } = await algoliaSearch.searchSingleIndex({
		indexName: SHOWS_INDEX,
		searchParams: {
			query: q.trim(),
			hitsPerPage: Number(limit),
			filters: filters.join(" AND "),
		},
	});

	return hits;
}

export async function searchCitiesAlgolia({ q = "", lat, lng, limit = 20 }) {
	const hasCoords = lat !== undefined && lng !== undefined;

	const { hits } = await algoliaSearch.searchSingleIndex({
		indexName: CITIES_INDEX,
		searchParams: {
			query: q.trim(),
			hitsPerPage: Number(limit),
			...(hasCoords
				? {
						aroundLatLng: `${Number(lat)}, ${Number(lng)}`,
						aroundRadius: "all",
						getRankingInfo: true,
					}
				: {}),
		},
	});

	return hits.map((hit) => ({
		id: hit.id,
		name: hit.name,
		tag: hit.tag,
		popular: hit.popular,
		lat: hit.lat,
		lng: hit.lng,
		distanceKm:
			hasCoords && hit._rankingInfo?.geoDistance !== undefined
				? Number((hit._rankingInfo.geoDistance / 1000).toFixed(1))
				: undefined,
	}));
}
