import React, { useState } from "react";
import { CITIES } from "../data/shows";
import { CheckIcon, CloseIcon, SparklesIcon } from "./Icons";

export default function ListShowModal({ onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Concerts & Live Music");
  const [city, setCity] = useState("Mumbai");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl border border-zinc-200 bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SparklesIcon className="h-5 w-5 text-[#DF1827]" />
            <h2 className="font-display text-xl font-bold text-zinc-900">Host on SceneQ</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-full p-2 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckIcon className="h-6 w-6" />
            </div>
            <h3 className="font-display mt-4 text-lg font-bold text-zinc-900">
              Partner Request Received
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-zinc-500">
              Our curation team will reach out within 24 hours to get &ldquo;{title}&rdquo; live in{" "}
              {city}.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-full bg-[#DF1827] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#c51422]"
            >
              Back to SceneQ
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <p className="text-xs leading-relaxed text-zinc-500">
              Sell out comedy clubs, indie gigs, pop-up dining, or screenings with instant QR
              check-in and zero setup cost.
            </p>
            <div>
              <label className="block text-xs font-semibold text-zinc-700">Event or Show Name</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Midnight Acoustic Sessions"
                className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 focus:border-[#DF1827] focus:bg-white focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-zinc-700">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-xs text-zinc-900 focus:border-[#DF1827] focus:bg-white focus:outline-none"
                >
                  <option>Concerts &amp; Live Music</option>
                  <option>Stand-Up Comedy</option>
                  <option>Theatre &amp; Arts</option>
                  <option>Dining &amp; Nightlife</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-700">City</label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-xs text-zinc-900 focus:border-[#DF1827] focus:bg-white focus:outline-none"
                >
                  {CITIES.map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-[#DF1827] py-3 text-sm font-bold text-white shadow-md shadow-[#DF1827]/20 transition hover:bg-[#c51422]"
            >
              Request Onboarding
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
