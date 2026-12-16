import React from "react";
import { MapPinIcon, StarIcon } from "./Icons";

export default function ShowCard({ show, onSelect }) {
  return (
    <article
      onClick={() => onSelect(show)}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#DF1827]/45 hover:shadow-xl hover:shadow-rose-950/10"
    >
      {/* Poster Container (2:3 aspect ratio) */}
      <div className={`relative aspect-[2/3] w-full overflow-hidden bg-gradient-to-br ${show.gradient}`}>
        <img
          src={show.image}
          alt={show.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />

        {/* Top Badges */}
        <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
          {show.sellingFast ? (
            <span className="rounded-full bg-[#DF1827] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase shadow-md">
              Selling Fast
            </span>
          ) : (
            <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold text-zinc-900 shadow-sm backdrop-blur-md">
              {show.format}
            </span>
          )}

          <span className="rounded-md bg-black/70 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md">
            {show.ageRating}
          </span>
        </div>

        {/* Bottom Rating Strip */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-zinc-900 shadow-sm backdrop-blur-md">
            <StarIcon className="h-3.5 w-3.5 text-[#DF1827]" />
            <span>{show.rating}</span>
            <span className="text-[11px] font-medium text-zinc-500">({show.votes})</span>
          </div>

          <span className="rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
            {show.duration}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <h3 className="font-display line-clamp-1 text-base font-bold text-zinc-900 transition group-hover:text-[#DF1827] sm:text-lg">
            {show.title}
          </h3>
          <p className="mt-1 line-clamp-1 text-xs font-medium text-zinc-500">
            {show.genre} • {show.language}
          </p>

          <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-zinc-700">
            <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-[#DF1827]" />
            <span className="line-clamp-1">{show.venue}</span>
          </div>
          <p className="mt-1 text-xs font-medium text-zinc-500">{show.dateText}</p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3">
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
              Starting
            </span>
            <span className="font-display text-base font-bold text-zinc-900">
              ₹{show.price.toLocaleString("en-IN")}
            </span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(show);
            }}
            className="rounded-full bg-rose-50 px-4 py-1.5 text-xs font-bold text-[#DF1827] transition group-hover:bg-[#DF1827] group-hover:text-white group-hover:shadow-md group-hover:shadow-[#DF1827]/25"
          >
            Book
          </button>
        </div>
      </div>
    </article>
  );
}
