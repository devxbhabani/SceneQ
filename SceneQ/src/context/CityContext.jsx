import React, { useEffect, useState } from "react";
import { CITIES } from "../data/cities";
import { CityContext } from "./contexts";
import { fetchCities } from "../api/showsApi";

const STORAGE_KEY = "sceneq_selected_city";

export function CityProvider({ children }) {
	const [cities, setCities] = useState(CITIES);

	const [selectedCity, setSelectedCity] = useState(() => {
		try {
			const savedId = localStorage.getItem(STORAGE_KEY);
			return CITIES.find((c) => c.id === savedId) || CITIES[0];
		} catch {
			return CITIES[0];
		}
	});

	useEffect(() => {
		let cancelled = false;

		(async () => {
			const liveCities = await fetchCities();
			if (
				cancelled ||
				!Array.isArray(liveCities) ||
				liveCities.length === 0
			) {
				return;
			}
			setCities(liveCities);
			setSelectedCity((prev) => {
				const matched = liveCities.find((c) => c.id === prev?.id);
				return matched || liveCities[0];
			});
		})();
		return () => {
			cancelled = true;
		};
	}, []);

	useEffect(() => {
		if (!selectedCity?.id) return;
		try {
			localStorage.setItem(STORAGE_KEY, selectedCity.id);
		} catch {
			// Ignore storage errors in restricted contexts
		}
	}, [selectedCity]);

	return (
		<CityContext.Provider value={{ cities, selectedCity, setSelectedCity }}>
			{children}
		</CityContext.Provider>
	);
}
