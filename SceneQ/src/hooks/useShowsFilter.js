import { useMemo, useState } from "react";

export function useShowsFilter(shows, selectedCityId) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [quickFilter, setQuickFilter] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredShows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return shows.filter((show) => {
      const matchesCity = show.cities.includes(selectedCityId);
      const matchesCategory = activeCategory === "all" || show.category === activeCategory;
      const matchesSearch =
        !q ||
        show.title.toLowerCase().includes(q) ||
        show.genre.toLowerCase().includes(q) ||
        show.venue.toLowerCase().includes(q) ||
        show.language.toLowerCase().includes(q);

      let matchesQuick = true;
      if (quickFilter === "today") matchesQuick = show.dateTag === "today";
      if (quickFilter === "weekend") matchesQuick = show.dateTag === "weekend";
      if (quickFilter === "under500") matchesQuick = show.price <= 500;
      if (quickFilter === "imax") matchesQuick = show.isImax;
      if (quickFilter === "selling-fast") matchesQuick = show.sellingFast;

      return matchesCity && matchesCategory && matchesSearch && matchesQuick;
    });
  }, [shows, selectedCityId, activeCategory, quickFilter, searchQuery]);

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
