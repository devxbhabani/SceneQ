import { asc, eq } from "drizzle-orm";
import {
	categories,
	curatedCollections,
	heroSpotlights,
	quickFilters,
	upcomingDrops,
} from "../models/catalogMetaSchema.js";
import { db } from "../config/db.js";

export async function getCatalogMeta() {
	const [catRows, filterRows, heroRows, collectionRows, dropRows] =
		await Promise.all([
			db
				.select()
				.from(categories)
				.where(eq(categories.isActive, true))
				.orderBy(asc(categories.sortOrder)),
			db
				.select()
				.from(quickFilters)
				.where(eq(quickFilters.isActive, true))
				.orderBy(asc(quickFilters.sortOrder)),
			db
				.select()
				.from(heroSpotlights)
				.where(eq(heroSpotlights.isActive, true))
				.orderBy(asc(heroSpotlights.sortOrder)),
			db
				.select()
				.from(curatedCollections)
				.where(eq(curatedCollections.isActive, true))
				.orderBy(asc(curatedCollections.sortOrder)),
			db
				.select()
				.from(upcomingDrops)
				.where(eq(upcomingDrops.isActive, true))
				.orderBy(asc(upcomingDrops.sortOrder)),
		]);
	return {
		categories: catRows,
		quickFilters: filterRows,
		heroSpotlights: heroRows,
		curatedCollections: collectionRows,
		upcomingDrops: dropRows,
	};
}
