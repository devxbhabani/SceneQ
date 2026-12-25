import "../config/env.js";
import { db } from "../config/db.js";
import {
	categories,
	curatedCollections,
	heroSpotlights,
	quickFilters,
	upcomingDrops,
} from "../models/catalogMetaSchema.js";
import {
	CATEGORIES,
	CURATED_COLLECTIONS,
	HERO_SPOTLIGHTS,
	QUICK_FILTERS,
	UPCOMING_DROPS,
} from "../../../SceneQ/src/data/shows.js";

async function seedMeta() {
	for (const [i, item] of CATEGORIES.entries()) {
		await db
			.insert(categories)
			.values({ ...item, sortOrder: i, isActive: true })
			.onConflictDoUpdate({
				target: categories.id,
				set: { label: item.label, sortOrder: i, isActive: true },
			});
	}

	for (const [i, item] of QUICK_FILTERS.entries()) {
		await db
			.insert(quickFilters)
			.values({ ...item, sortOrder: i, isActive: true })
			.onConflictDoUpdate({
				target: quickFilters.id,
				set: { label: item.label, sortOrder: i, isActive: true },
			});
	}

	for (const [i, item] of HERO_SPOTLIGHTS.entries()) {
		await db
			.insert(heroSpotlights)
			.values({ ...item, sortOrder: i, isActive: true })
			.onConflictDoUpdate({
				target: heroSpotlights.id,
				set: { ...item, sortOrder: i, isActive: true },
			});
	}

	for (const [i, item] of CURATED_COLLECTIONS.entries()) {
		await db
			.insert(curatedCollections)
			.values({ ...item, sortOrder: i, isActive: true })
			.onConflictDoUpdate({
				target: curatedCollections.id,
				set: { ...item, sortOrder: i, isActive: true },
			});
	}

	for (const [i, item] of UPCOMING_DROPS.entries()) {
		await db
			.insert(upcomingDrops)
			.values({ ...item, sortOrder: i, isActive: true })
			.onConflictDoUpdate({
				target: upcomingDrops.id,
				set: { ...item, sortOrder: i, isActive: true },
			});
	}

	console.log("Catalog metadata seeded successfully.");
}

seedMeta()
	.then(() => process.exit(0))
	.catch((err) => {
		console.error("Meta seed failed:", err);
		process.exit(1);
	});
