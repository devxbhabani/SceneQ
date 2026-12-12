import React, { useEffect, useState } from "react";
import {
  CalendarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  MapPinIcon,
  PlayIcon,
  TicketIcon,
} from "./Icons";

export default function HeroSpotlight({ spotlights, shows, onBookShow }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || spotlights.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % spotlights.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused, spotlights.length]);

  const current = spotlights[activeIndex];
  const linkedShow = shows.find((s) => s.id === current.showId) || shows[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + spotlights.length) % spotlights.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % spotlights.length);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/10 bg-[#09090D]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-7 lg:px-8">
        <div className="relative h-[430px] overflow-hidden rounded-3xl border border-white/10 bg-zinc-950 shadow-2xl sm:h-[480px] lg:h-[520px]">
          {/* Background Slide Images */}
          {spotlights.map((item, idx) => (
            <div
              key={item.id}
              className={`absolute inset-0 transition-all duration-700 ease-out ${
                idx === activeIndex
                  ? "scale-100 opacity-100"
                  : "pointer-events-none scale-105 opacity-0"
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover object-center"
              />
              {/* Scrims for editorial contrast */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#09090D] via-[#09090D]/75 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090D] via-transparent to-[#09090D]/30" />
            </div>
          ))}

          {/* Atmospheric Glow */}
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#DF1827]/25 blur-3xl animate-pulse-glow" />

          {/* Content Overlay */}
          <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-10 lg:max-w-2xl lg:justify-center lg:p-14">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DF1827] px-3 py-1 text-[11px] font-bold tracking-wider text-white uppercase shadow-md shadow-[#DF1827]/30">
                <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                {current.eyebrow}
              </span>
              {current.badges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-white/15 bg-black/45 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-zinc-200 backdrop-blur-md"
                >
                  {badge}
                </span>
              ))}
            </div>

            <h1 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl">
              {current.title}
            </h1>

            <p className="mt-3 line-clamp-2 max-w-xl text-sm leading-relaxed text-zinc-300 sm:line-clamp-3 sm:text-base">
              {current.subtitle}
            </p>

            {/* Metadata row */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-zinc-200 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <CalendarIcon className="h-4 w-4 text-[#DF1827]" />
                {current.dateLabel}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPinIcon className="h-4 w-4 text-[#DF1827]" />
                {current.venueLabel}
              </span>
              <span className="rounded-md bg-white/10 px-2 py-0.5 font-semibold text-amber-300">
                {current.priceLabel}
              </span>
            </div>

            {/* CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onBookShow(linkedShow)}
                className="inline-flex items-center gap-2 rounded-full bg-[#DF1827] px-6 py-3 text-sm font-bold text-white shadow-xl shadow-[#DF1827]/30 transition hover:-translate-y-0.5 hover:bg-[#c51422] active:translate-y-0"
              >
                <TicketIcon className="h-4 w-4" />
                {current.ctaLabel}
              </button>

              <button
                type="button"
                onClick={() => onBookShow(linkedShow)}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:border-white/35 hover:bg-white/15"
              >
                <PlayIcon className="h-3.5 w-3.5" />
                Showtimes &amp; Seats
              </button>
            </div>
          </div>

          {/* Slide Navigation Controls */}
          <div className="absolute bottom-5 right-5 z-20 flex items-center gap-2 sm:bottom-8 sm:right-8">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous spotlight"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur-md transition hover:border-white/35 hover:bg-black/75"
            >
              <ChevronLeftIcon className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-black/50 px-2.5 py-2 backdrop-blur-md">
              {spotlights.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? "w-6 bg-[#DF1827]"
                      : "w-1.5 bg-white/35 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next spotlight"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur-md transition hover:border-white/35 hover:bg-black/75"
            >
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
