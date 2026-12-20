import React, { useEffect, useState } from "react";
import { CITIES } from "../data/shows";
import { CityContext } from "./contexts";

const STORAGE_KEY = "sceneq_selected_city";

export function CityProvider({ children }) {
  const [selectedCity, setSelectedCity] = useState(() => {
    try {
      const savedId = localStorage.getItem(STORAGE_KEY);
      return CITIES.find((c) => c.id === savedId) || CITIES[0];
    } catch {
      return CITIES[0];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, selectedCity.id);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [selectedCity]);

  return (
    <CityContext.Provider value={{ cities: CITIES, selectedCity, setSelectedCity }}>
      {children}
    </CityContext.Provider>
  );
}
