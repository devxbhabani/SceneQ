import React from "react";
import { CATEGORIES, CITIES } from "../../data/shows";
import { BrandLogo } from "../ui/Icons";

export default function Footer({
  onSelectCity,
  onSelectCategory,
  onOpenClassicHome,
  onOpenListShow,
  onOpenPasses,
}) {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <BrandLogo className="h-8 w-8" />
              <span className="font-display text-xl font-bold text-zinc-900">
                Scene<span className="text-[#DF1827]">Q</span>
              </span>
            </div>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-zinc-600">
              SceneQ is your all-in-one entertainment companion to discover, book, and experience
              the best movies, concerts, comedy shows, and live events in your city—without ever
              waiting in line.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-900">
              Explore Cities
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-zinc-600">
              {CITIES.map((city) => (
                <li key={city.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCity(city);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="transition hover:text-[#DF1827]"
                  >
                    Shows in {city.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-900">
              Categories
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-zinc-600">
              {CATEGORIES.filter((c) => c.id !== "all").map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory(cat.id);
                      document
                        .getElementById("explore-shows")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="transition hover:text-[#DF1827]"
                  >
                    {cat.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-zinc-200 pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} SceneQ Entertainment. Skip the queue, catch the scene.</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenClassicHome}
              className="hover:text-[#DF1827]"
            >
              Classic Home
            </button>
            <button
              type="button"
              onClick={onOpenListShow}
              className="hover:text-[#DF1827]"
            >
              Partner With Us
            </button>
            <button
              type="button"
              onClick={onOpenPasses}
              className="hover:text-[#DF1827]"
            >
              Retrieve Passes
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
