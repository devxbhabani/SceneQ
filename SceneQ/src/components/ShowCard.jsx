import React from "react";
import { MapPinIcon, StarIcon } from "./Icons";

export default function ShowCard({ show, onSelect }) {
  return (
    <article
      onClick={() => onSelect(show)}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#13131A] transition duration-300 hover:-translate-y-1 hover:border-white/25 hover:shadow-2xl hover:shadow-black/60"
    >
      {/* Poster Container (2:3 aspect ratio) */}
      <div className={`relative aspect-[2/3] w-full overflow-hidden bg-gradient-to-br ${show.gradient}`}>
        <img
          src={show.image}
          alt={show.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#13131A] via-black/15 to-transparent" />

        {/* Top Badges */}
        <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
          {show.sellingFast ? (
            <span className="rounded-full bg-[#DF1827] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase shadow-md">
              Selling Fast
            </span>
          ) : (
            <span className="rounded-full border border-white/20 bg-black/60 px-2.5 py-0.5 text-[10px] font-semibold text-zinc-100 backdrop-blur-md">
              {show.format}
            </span>
          )}

          <span className="rounded-md bg-black/65 px-2 py-0.5 text-[10px] font-semibold text-zinc-200 backdrop-blur-md">
            {show.ageRating}
          </span>
        </div>

        {/* Bottom Rating Strip */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/75 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
            <StarIcon className="h-3.5 w-3.5 text-amber-400" />
            <span>{show.rating}</span>
            <span className="text-[11px] font-normal text-zinc-400">({show.votes})</span>
          </div>

          <span className="rounded-full border border-white/15 bg-black/75 px-2.5 py-1 text-[11px] font-medium text-zinc-200 backdrop-blur-md">
            {show.duration}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display line-clamp-1 text-base font-bold text-white transition group-hover:text-[#ff4b58] sm:text-lg">
              {show.title}
            </h3>
          </div>
          <p className="mt-1 line-clamp-1 text-xs font-medium text-zinc-400">
            {show.genre} • {show.language}
          </p>

          <div className="mt-3 flex items-center gap-1.5 text-xs text-zinc-300">
            <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
            <span className="line-clamp-1">{show.venue}</span>
          </div>
          <p className="mt-1 text-xs font-medium text-zinc-400">{show.dateText}</p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-zinc-500">
              Starting
            </span>
            <span className="font-display text-base font-bold text-white">
              ₹{show.price.toLocaleString("en-IN")}
            </span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(show);
            }}
            className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-white transition group-hover:bg-[#DF1827] group-hover:shadow-lg group-hover:shadow-[#DF1827]/25"
          >
            Book
          </button>
        </div>
      </div>
    </article>
  );
}
