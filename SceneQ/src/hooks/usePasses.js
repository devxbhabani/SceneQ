import { useContext } from "react";
import { PassesContext } from "../context/contexts";

export function usePasses() {
  const ctx = useContext(PassesContext);
  if (!ctx) {
    throw new Error("usePasses must be used within a PassesProvider");
  }
  return ctx;
}
