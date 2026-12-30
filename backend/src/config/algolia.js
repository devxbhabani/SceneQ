import { algoliasearch } from "algoliasearch";

const appId = process.env.ALGOLIA_APP_ID;
const adminKey = process.env.ALGOLIA_ADMIN_KEY;
const searchKey = process.env.ALGOLIA_SEARCH_KEY || adminKey;

// For indexing / syncing (seed script & admin routes)
export const algoliaAdmin =
	appId && adminKey ? algoliasearch(appId, adminKey) : null;

// for querying
export const algoliaSearch =
	appId && searchKey ? algoliasearch(appId, searchKey) : null;

export const SHOWS_INDEX = "sceneq_shows";
export const CITIES_INDEX = "sceneq_cities";
