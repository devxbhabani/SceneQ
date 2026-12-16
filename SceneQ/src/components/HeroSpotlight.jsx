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
      className="relative overflow-hidden border-b border-rose-100 bg-gradient-to-b from-rose-50/70 via-white to-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-7 lg:px-8">
        <div className="relative h-[430px] overflow-hidden rounded-3xl border border-rose-200/80 bg-zinc-900 shadow-2xl shadow-rose-950/15 sm:h-[480px] lg:h-[520px]">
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
              {/* Warm crimson-tinted dark scrim for crisp white typography */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#1D070A]/95 via-[#240A0E]/75 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#160507]/90 via-transparent to-black/20" />
            </div>
          ))}

          {/* Atmospheric Glow */}
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#DF1827]/35 blur-3xl animate-pulse-glow" />

          {/* Content Overlay */}
          <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-10 lg:max-w-2xl lg:justify-center lg:p-14">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DF1827] px-3 py-1 text-[11px] font-bold tracking-wider text-white uppercase shadow-md shadow-[#DF1827]/35">
                <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                {current.eyebrow}
              </span>
              {current.badges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-white/25 bg-white/15 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-md"
                >
                  {badge}
                </span>
              ))}
            </div>

            <h1 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl">
              {current.title}
            </h1>

            <p className="mt-3 line-clamp-2 max-w-xl text-sm leading-relaxed text-zinc-200 sm:line-clamp-3 sm:text-base">
              {current.subtitle}
            </p>

            {/* Metadata row */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-white/90 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <CalendarIcon className="h-4 w-4 text-[#ff6b76]" />
                {current.dateLabel}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPinIcon className="h-4 w-4 text-[#ff6b76]" />
                {current.venueLabel}
              </span>
              <span className="rounded-md bg-white px-2.5 py-0.5 font-bold text-[#DF1827]">
                {current.priceLabel}
              </span>
            </div>

            {/* CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onBookShow(linkedShow)}
                className="inline-flex items-center gap-2 rounded-full bg-[#DF1827] px-6 py-3 text-sm font-bold text-white shadow-xl shadow-[#DF1827]/35 transition hover:-translate-y-0.5 hover:bg-[#c51422] active:translate-y-0"
              >
                <TicketIcon className="h-4 w-4" />
                {current.ctaLabel}
              </button>

              <button
                type="button"
                onClick={() => onBookShow(linkedShow)}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/95 px-5 py-3 text-sm font-bold text-zinc-900 shadow-lg transition hover:bg-white"
              >
                <PlayIcon className="h-3.5 w-3.5 text-[#DF1827]" />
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
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/90 text-zinc-900 shadow-md backdrop-blur-md transition hover:bg-white"
            >
              <ChevronLeftIcon className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-1.5 rounded-full border border-white/20 bg-black/45 px-2.5 py-2 backdrop-blur-md">
              {spotlights.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? "w-6 bg-[#DF1827]"
                      : "w-1.5 bg-white/50 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next spotlight"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/90 text-zinc-900 shadow-md backdrop-blur-md transition hover:bg-white"
            >
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
