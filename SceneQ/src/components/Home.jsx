import React, { useMemo, useState } from "react";
import {
  CATEGORIES,
  CITIES,
  CURATED_COLLECTIONS,
  HERO_SPOTLIGHTS,
  QUICK_FILTERS,
  SHOWS,
  UPCOMING_DROPS,
} from "../data/shows";
import BookingModal from "./BookingModal";
import CityModal from "./CityModal";
import HeroSpotlight from "./HeroSpotlight";
import {
  BellIcon,
  BrandLogo,
  CheckIcon,
  ChevronRightIcon,
  QrIcon,
  SparklesIcon,
  TicketIcon,
} from "./Icons";
import ListShowModal from "./ListShowModal";
import Navbar from "./Navbar";
import PassesModal from "./PassesModal";
import PreviousHome from "./PreviousHome";
import ShowCard from "./ShowCard";

export default function Home() {
  const [selectedCity, setSelectedCity] = useState(CITIES[0]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [quickFilter, setQuickFilter] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [cityModalOpen, setCityModalOpen] = useState(false);
  const [passesModalOpen, setPassesModalOpen] = useState(false);
  const [listShowModalOpen, setListShowModalOpen] = useState(false);
  const [activeShow, setActiveShow] = useState(null);
  const [passes, setPasses] = useState([]);
  const [notifiedDrops, setNotifiedDrops] = useState([]);
  const [showClassicHome, setShowClassicHome] = useState(false);

  const filteredShows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SHOWS.filter((show) => {
      const matchesCity = show.cities.includes(selectedCity.id);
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
  }, [selectedCity.id, activeCategory, quickFilter, searchQuery]);

  const handleConfirmBooking = (ticket) => {
    setPasses((prev) => [ticket, ...prev]);
  };

  const toggleNotify = (dropId) => {
    setNotifiedDrops((prev) =>
      prev.includes(dropId) ? prev.filter((id) => id !== dropId) : [...prev, dropId]
    );
  };

  const applyCollection = (collection) => {
    setActiveCategory(collection.filterCategory);
    setQuickFilter(collection.filterQuick);
    const el = document.getElementById("explore-shows");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const resetFilters = () => {
    setActiveCategory("all");
    setQuickFilter(null);
    setSearchQuery("");
  };

  if (showClassicHome) {
    return (
      <div className="relative">
        <button
          type="button"
          onClick={() => setShowClassicHome(false)}
          className="fixed right-5 top-5 z-50 rounded-full border border-white/30 bg-black/40 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-black/65"
        >
          Back to Full Landing Page
        </button>
        <PreviousHome />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#09090D] text-[#F5F5F7]">
      <Navbar
        selectedCity={selectedCity}
        onOpenCityModal={() => setCityModalOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        passesCount={passes.length}
        onOpenPasses={() => setPassesModalOpen(true)}
        onOpenListShow={() => setListShowModalOpen(true)}
      />

      <main>
        {/* Hero Carousel */}
        <HeroSpotlight
          spotlights={HERO_SPOTLIGHTS}
          shows={SHOWS}
          onBookShow={(show) => setActiveShow(show)}
        />

        {/* Explore Section: Categories + Quick Filters + Shows Grid */}
        <section id="explore-shows" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          {/* Category Tabs */}
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#DF1827]">
                <SparklesIcon className="h-3.5 w-3.5" />
                <span>Live in {selectedCity.name}</span>
              </div>
              <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Trending Shows &amp; Experiences
              </h2>
            </div>

            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat.id;
                if (showClassicHome) {
    return (
      <div className="relative">
        <button
          type="button"
          onClick={() => setShowClassicHome(false)}
          className="fixed right-5 top-5 z-50 rounded-full border border-white/30 bg-black/40 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-black/65"
        >
          Back to Full Landing Page
        </button>
        <PreviousHome />
      </div>
    );
  }

  return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                      active
                        ? "bg-white text-black shadow-md"
                        : "border border-white/10 bg-white/[0.04] text-zinc-300 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Filters Row */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
              {QUICK_FILTERS.map((filter) => {
                const active = quickFilter === filter.id;
                if (showClassicHome) {
    return (
      <div className="relative">
        <button
          type="button"
          onClick={() => setShowClassicHome(false)}
          className="fixed right-5 top-5 z-50 rounded-full border border-white/30 bg-black/40 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-black/65"
        >
          Back to Full Landing Page
        </button>
        <PreviousHome />
      </div>
    );
  }

  return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setQuickFilter(active ? null : filter.id)}
                    className={`shrink-0 rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                      active
                        ? "border-[#DF1827] bg-[#DF1827]/20 text-white"
                        : "border-white/10 bg-transparent text-zinc-400 hover:border-white/25 hover:text-zinc-200"
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 text-xs text-zinc-400">
              <span>
                Showing <strong className="text-white">{filteredShows.length}</strong>{" "}
                {filteredShows.length === 1 ? "event" : "events"}
              </span>
              {(activeCategory !== "all" || quickFilter || searchQuery) && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="font-semibold text-[#ff5663] hover:underline"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {/* Shows Grid */}
          {filteredShows.length > 0 ? (
            <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {filteredShows.map((show) => (
                <ShowCard key={show.id} show={show} onSelect={(item) => setActiveShow(item)} />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-3xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-14 text-center">
              <h3 className="font-display text-lg font-bold text-white">
                No matching shows in {selectedCity.name}
              </h3>
              <p className="mx-auto mt-1.5 max-w-md text-sm text-zinc-400">
                Try clearing your filters or switching cities to explore more concerts, IMAX
                screenings, and comedy nights.
              </p>
              <div className="mt-5 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="rounded-full bg-[#DF1827] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#c51422]"
                >
                  Show All Events
                </button>
                <button
                  type="button"
                  onClick={() => setCityModalOpen(true)}
                  className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
                >
                  Change City
                </button>
              </div>
            </div>
          )}
        </section>

        {/* The SceneQ Edit — District-style Curated Collections */}
        <section className="border-y border-white/10 bg-[#0D0D13]">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                  The SceneQ Edit
                </span>
                <h2 className="font-display mt-1 text-2xl font-bold text-white sm:text-3xl">
                  Curated by Mood &amp; Format
                </h2>
              </div>
              <span className="hidden text-xs text-zinc-400 sm:block">
                Click any collection to filter live listings
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CURATED_COLLECTIONS.map((col) => (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => applyCollection(col)}
                  className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${col.accent} p-5 text-left transition duration-300 hover:-translate-y-1 hover:border-white/25`}
                >
                  <span className="inline-block rounded-full border border-white/20 bg-black/30 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-200">
                    {col.count}
                  </span>
                  <h3 className="font-display mt-6 text-lg font-bold text-white">{col.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-300">{col.subtitle}</p>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-white/90 transition group-hover:translate-x-1">
                    Explore <ChevronRightIcon className="h-3.5 w-3.5" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Upcoming Drops & Notify Me */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#161620] via-[#101017] to-[#1A0D12] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-md">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DF1827]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#ff5663]">
                  <BellIcon className="h-3.5 w-3.5" />
                  Early Access Alerts
                </span>
                <h2 className="font-display mt-3 text-2xl font-bold text-white sm:text-3xl">
                  Upcoming Tours &amp; Ticket Drops
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  Beat the rush before general sales open. Tap &ldquo;Notify Me&rdquo; to lock in
                  instant presale alerts.
                </p>
              </div>

              <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-3">
                {UPCOMING_DROPS.map((drop) => {
                  const notified = notifiedDrops.includes(drop.id);
                  if (showClassicHome) {
    return (
      <div className="relative">
        <button
          type="button"
          onClick={() => setShowClassicHome(false)}
          className="fixed right-5 top-5 z-50 rounded-full border border-white/30 bg-black/40 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-black/65"
        >
          Back to Full Landing Page
        </button>
        <PreviousHome />
      </div>
    );
  }

  return (
                    <div
                      key={drop.id}
                      className="flex flex-col justify-between rounded-2xl border border-white/10 bg-black/35 p-4"
                    >
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                          {drop.tag}
                        </span>
                        <h3 className="font-display mt-1.5 text-sm font-bold text-white">
                          {drop.title}
                        </h3>
                        <p className="mt-1 text-xs text-zinc-400">{drop.city}</p>
                        <p className="mt-0.5 text-xs font-medium text-zinc-300">{drop.date}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleNotify(drop.id)}
                        className={`mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold transition ${
                          notified
                            ? "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40"
                            : "border border-white/15 bg-white/5 text-white hover:border-[#DF1827]/60 hover:bg-[#DF1827]/20"
                        }`}
                      >
                        {notified ? (
                          <>
                            <CheckIcon className="h-3.5 w-3.5" />
                            Alert Set
                          </>
                        ) : (
                          <>
                            <BellIcon className="h-3.5 w-3.5" />
                            Notify Me
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Why SceneQ Value Strip */}
        <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-[#121218] p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DF1827]/15 text-[#DF1827]">
                <QrIcon className="h-5 w-5" />
              </div>
              <h3 className="font-display mt-4 text-base font-bold text-white">
                Zero Box-Office Queues
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                Walk straight to the venue scanner with encrypted mobile QR passes—works even
                offline at crowded stadiums.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#121218] p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
                <TicketIcon className="h-5 w-5" />
              </div>
              <h3 className="font-display mt-4 text-base font-bold text-white">
                Live Seat-Map Precision
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                Pick exact theatre rows, VIP lounges, or fan-pit zones with transparent pricing
                before you check out.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#121218] p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                <SparklesIcon className="h-5 w-5" />
              </div>
              <h3 className="font-display mt-4 text-base font-bold text-white">
                Curated City Discovery
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                From IMAX blockbusters to secret comedy basements and rooftop vinyl nights,
                everything worth going to lives here.
              </p>
            </div>
          </div>
        </section>

        {/* Classic SceneQ Crimson Brand Section (from PreviousHome) */}
        <section className="bg-[#DF1827] px-6 py-20 text-white sm:px-12 lg:px-32">
          <div className="mx-auto flex max-w-3xl flex-col items-center justify-center text-center">
            <h2 className="font-display py-4 text-4xl font-bold tracking-tight sm:text-5xl">
              SceneQ
            </h2>
            <p className="text-sm font-semibold leading-relaxed text-white/95 sm:text-base">
              SceneQ is your all-in-one entertainment companion to discover, book, and experience
              the best movies, concerts, comedy shows, and live events in your city—without ever
              waiting in line.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#explore-shows"
                className="rounded-full bg-white px-6 py-2.5 text-xs font-bold text-[#DF1827] shadow-lg transition hover:bg-zinc-100 sm:text-sm"
              >
                Explore Shows Above
              </a>
              <button
                type="button"
                onClick={() => setShowClassicHome(true)}
                className="rounded-full border border-white/35 bg-black/15 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-black/30 sm:text-sm"
              >
                Open Fullscreen Classic View
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#07070A]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2.5">
                <BrandLogo className="h-8 w-8" />
                <span className="font-display text-xl font-bold text-white">
                  Scene<span className="text-[#DF1827]">Q</span>
                </span>
              </div>
              <p className="mt-3 max-w-sm text-xs leading-relaxed text-zinc-400">
                SceneQ is your all-in-one entertainment companion to discover, book, and experience
                the best movies, concerts, comedy shows, and live events in your city—without ever
                waiting in line.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-200">
                Explore Cities
              </h4>
              <ul className="mt-3 space-y-2 text-xs text-zinc-400">
                {CITIES.slice(0, 5).map((city) => (
                  <li key={city.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCity(city);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="transition hover:text-white"
                    >
                      Shows in {city.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-200">
                Categories
              </h4>
              <ul className="mt-3 space-y-2 text-xs text-zinc-400">
                {CATEGORIES.filter((c) => c.id !== "all").map((cat) => (
                  <li key={cat.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCategory(cat.id);
                        document
                          .getElementById("explore-shows")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="transition hover:text-white"
                    >
                      {cat.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row">
            <p>© {new Date().getFullYear()} SceneQ Entertainment. Skip the queue, catch the scene.</p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setShowClassicHome(true)}
                className="hover:text-zinc-300"
              >
                Classic Home
              </button>
              <button
                type="button"
                onClick={() => setListShowModalOpen(true)}
                className="hover:text-zinc-300"
              >
                Partner With Us
              </button>
              <button
                type="button"
                onClick={() => setPassesModalOpen(true)}
                className="hover:text-zinc-300"
              >
                Retrieve Passes
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {cityModalOpen && (
        <CityModal
          cities={CITIES}
          selectedCity={selectedCity}
          onSelectCity={setSelectedCity}
          onClose={() => setCityModalOpen(false)}
        />
      )}

      {activeShow && (
        <BookingModal
          show={activeShow}
          onClose={() => setActiveShow(null)}
          onConfirmBooking={handleConfirmBooking}
        />
      )}

      {passesModalOpen && (
        <PassesModal passes={passes} onClose={() => setPassesModalOpen(false)} />
      )}

      {listShowModalOpen && <ListShowModal onClose={() => setListShowModalOpen(false)} />}
    </div>
  );
}
