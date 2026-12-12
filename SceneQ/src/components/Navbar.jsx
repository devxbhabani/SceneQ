import React, { useEffect, useRef } from "react";
import {
  BrandLogo,
  ChevronDownIcon,
  CloseIcon,
  MapPinIcon,
  SearchIcon,
  TicketIcon,
} from "./Icons";

const NAV_LINKS = [
  { id: "movies", label: "Movies" },
  { id: "concerts", label: "Concerts" },
  { id: "comedy", label: "Comedy" },
  { id: "experiences", label: "Nightlife" },
  { id: "sports", label: "Sports" },
];

export default function Navbar({
  selectedCity,
  onOpenCityModal,
  searchQuery,
  onSearchChange,
  activeCategory,
  onSelectCategory,
  passesCount,
  onOpenPasses,
  onOpenListShow,
}) {
  const searchInputRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "/" && document.activeElement?.tagName !== "INPUT") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const scrollToExplore = (categoryId) => {
    onSelectCategory(categoryId);
    const el = document.getElementById("explore-shows");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#09090D]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand + City */}
        <div className="flex items-center gap-3 sm:gap-5">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
              onSelectCategory("all");
            }}
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <BrandLogo className="h-9 w-9 transition-transform duration-200 group-hover:scale-105" />
            <div className="flex flex-col leading-none">
              <span className="font-display text-xl font-bold tracking-tight text-white">
                Scene<span className="text-[#DF1827]">Q</span>
              </span>
              <span className="hidden text-[10px] font-medium tracking-widest text-zinc-400 uppercase sm:block">
                Skip the Queue
              </span>
            </div>
          </a>

          <button
            type="button"
            onClick={onOpenCityModal}
            className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.08] sm:text-sm"
          >
            <MapPinIcon className="h-3.5 w-3.5 text-[#DF1827]" />
            <span>{selectedCity.name}</span>
            <ChevronDownIcon className="h-3.5 w-3.5 text-zinc-400" />
          </button>
        </div>

        {/* Center: Search Bar */}
        <div className="hidden max-w-md flex-1 md:block">
          <div className="relative flex items-center">
            <SearchIcon className="pointer-events-none absolute left-3.5 h-4 w-4 text-zinc-400" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search movies, concerts, comedy, venues..."
              className="w-full rounded-full border border-white/10 bg-white/[0.05] py-2 pl-10 pr-12 text-sm text-white placeholder-zinc-400 transition focus:border-[#DF1827]/70 focus:bg-white/[0.08] focus:outline-none"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
                className="absolute right-3 rounded-full p-1 text-zinc-400 hover:bg-white/10 hover:text-white"
              >
                <CloseIcon className="h-3.5 w-3.5" />
              </button>
            ) : (
              <span className="pointer-events-none absolute right-3 rounded border border-white/15 bg-white/[0.04] px-1.5 py-0.5 text-[10px] font-medium text-zinc-400">
                /
              </span>
            )}
          </div>
        </div>

        {/* Right: Quick Links + Passes + CTA */}
        <div className="flex items-center gap-2 sm:gap-3">
          <nav className="hidden items-center gap-1 xl:flex">
            {NAV_LINKS.map((link) => {
              const active = activeCategory === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToExplore(link.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    active
                      ? "bg-white/15 text-white"
                      : "text-zinc-300 hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={onOpenListShow}
            className="hidden rounded-full border border-white/10 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-white/25 hover:text-white lg:inline-flex"
          >
            List Your Show
          </button>

          <button
            type="button"
            onClick={onOpenPasses}
            className="relative inline-flex items-center gap-2 rounded-full bg-[#DF1827] px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg shadow-[#DF1827]/25 transition hover:bg-[#c51422] sm:px-4 sm:py-2 sm:text-sm"
          >
            <TicketIcon className="h-4 w-4" />
            <span>My Passes</span>
            {passesCount > 0 && (
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold text-[#DF1827]">
                {passesCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Search Row */}
      <div className="border-t border-white/5 px-4 py-2.5 md:hidden">
        <div className="relative flex items-center">
          <SearchIcon className="pointer-events-none absolute left-3.5 h-4 w-4 text-zinc-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search movies, artists, comedy, venues..."
            className="w-full rounded-full border border-white/10 bg-white/[0.05] py-2 pl-10 pr-9 text-xs text-white placeholder-zinc-400 focus:border-[#DF1827]/70 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="absolute right-2.5 rounded-full p-1 text-zinc-400 hover:text-white"
            >
              <CloseIcon className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
