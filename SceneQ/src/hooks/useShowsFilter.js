import { useEffect, useMemo, useState } from "react";
import { searchShowsApi } from "../api/searchApi";

export function useShowsFilter(shows, selectedCityId) {
	const [activeCategory, setActiveCategory] = useState("all");
	const [quickFilter, setQuickFilter] = useState(null);
	const [searchQuery, setSearchQuery] = useState("");
	const [remoteResult, setRemoteResult] = useState({ key: "", items: null });

	const trimmed = searchQuery.trim();
	const requestKey = `${selectedCityId}|${activeCategory}|${trimmed}`;

	useEffect(() => {
		if (!trimmed) return;

		let cancelled = false;
		const timer = setTimeout(async () => {
			try {
				const items = await searchShowsApi({
					q: trimmed,
					cityId: selectedCityId,
					category: activeCategory,
				});
				if (!cancelled) setRemoteResult({ key: requestKey, items });
			} catch {
				// Leave items null to fall back to local filtering
				if (!cancelled) setRemoteResult({ key: requestKey, items: null });
			}
		}, 250);

		return () => {
			cancelled = true;
			clearTimeout(timer);
		};
	}, [trimmed, selectedCityId, activeCategory, requestKey]);

	const filteredShows = useMemo(() => {
		const useRemote =
			trimmed && remoteResult.key === requestKey && remoteResult.items;
		const baseList = useRemote
			? remoteResult.items
			: shows.filter((show) => {
					const q = trimmed.toLowerCase();
					const matchesCity = show.cities.includes(selectedCityId);
					const matchesCategory =
						activeCategory === "all" || show.category === activeCategory;
					const matchesSearch =
						!q ||
						show.title.toLowerCase().includes(q) ||
						show.genre.toLowerCase().includes(q) ||
						show.venue.toLowerCase().includes(q) ||
						show.language.toLowerCase().includes(q);
					return matchesCity && matchesCategory && matchesSearch;
				});

		return baseList.filter((show) => {
			if (quickFilter === "today") return show.dateTag === "today";
			if (quickFilter === "weekend") return show.dateTag === "weekend";
			if (quickFilter === "under500") return show.price <= 500;
			if (quickFilter === "imax") return show.isImax;
			if (quickFilter === "selling-fast") return show.sellingFast;
			return true;
		});
	}, [
		shows,
		selectedCityId,
		activeCategory,
		quickFilter,
		trimmed,
		remoteResult,
		requestKey,
	]);

	const resetFilters = () => {
		setActiveCategory("all");
		setQuickFilter(null);
		setSearchQuery("");
	};

	return {
		activeCategory,
		setActiveCategory,
		quickFilter,
		setQuickFilter,
		searchQuery,
		setSearchQuery,
		filteredShows,
		resetFilters,
	};
}
