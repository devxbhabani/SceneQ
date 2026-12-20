import React from "react";

const VARIANT_CLASSES = {
  crimson: "bg-[#DF1827] text-white shadow-xs",
  soft: "bg-rose-50 text-[#DF1827]",
  neutral: "bg-zinc-100 text-zinc-700",
};

export function Badge({ children, variant = "soft", className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.soft
      } ${className}`}
    >
      {children}
    </span>
  );
}
