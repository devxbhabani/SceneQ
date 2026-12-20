import React, { useEffect, useState } from "react";
import { createBooking } from "../api/showsApi";
import { PassesContext } from "./contexts";

const STORAGE_KEY = "sceneq_passes";

export function PassesProvider({ children }) {
  const [passes, setPasses] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(passes));
    } catch {
      // Ignore storage errors
    }
  }, [passes]);

  const addPass = async (ticket) => {
    setPasses((prev) => [ticket, ...prev]);
    await createBooking(ticket);
  };

  return (
    <PassesContext.Provider value={{ passes, addPass }}>
      {children}
    </PassesContext.Provider>
  );
}
