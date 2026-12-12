import React from "react";
import { CheckIcon, CloseIcon, MapPinIcon } from "./Icons";

export default function CityModal({ cities, selectedCity, onSelectCity, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-3xl border border-white/15 bg-[#121218] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-white">Choose Your City</h2>
            <p className="mt-1 text-xs text-zinc-400">
              Discover movies, concerts, and live scenes near you.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close city picker"
            className="rounded-full p-2 text-zinc-400 transition hover:bg-white/10 hover:text-white"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {cities.map((city) => {
            const active = city.id === selectedCity.id;
            return (
              <button
                key={city.id}
                type="button"
                onClick={() => {
                  onSelectCity(city);
                  onClose();
                }}
                className={`flex items-center justify-between rounded-2xl border p-3.5 text-left transition ${
                  active
                    ? "border-[#DF1827] bg-[#DF1827]/15 text-white"
                    : "border-white/10 bg-white/[0.03] text-zinc-200 hover:border-white/25 hover:bg-white/[0.07]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                      active ? "bg-[#DF1827] text-white" : "bg-white/10 text-zinc-300"
                    }`}
                  >
                    <MapPinIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{city.name}</div>
                    <div className="text-[11px] text-zinc-400">{city.tag}</div>
                  </div>
                </div>
                {active && <CheckIcon className="h-4 w-4 text-[#DF1827]" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
