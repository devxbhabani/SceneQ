import React, { useMemo, useState } from "react";
import { CalendarIcon, CheckIcon, CloseIcon, MapPinIcon, QrIcon, StarIcon, TicketIcon } from "./Icons";

const DATES = [
  { id: "today", label: "Today", sub: "12 Dec" },
  { id: "tomorrow", label: "Tomorrow", sub: "13 Dec" },
  { id: "sat", label: "Sat", sub: "19 Dec" },
  { id: "sun", label: "Sun", sub: "20 Dec" },
];

const SEAT_ROWS = [
  { row: "VIP", multiplier: 1.8, label: "VIP Lounge", seats: ["V1", "V2", "V3", "V4", "V5", "V6"] },
  { row: "GOLD", multiplier: 1.35, label: "Gold Circle", seats: ["G1", "G2", "G3", "G4", "G5", "G6", "G7", "G8"] },
  { row: "SILVER", multiplier: 1.0, label: "Standard", seats: ["S1", "S2", "S3", "S4", "S5", "S6", "S7", "S8"] },
];

const UNAVAILABLE_SEATS = new Set(["V3", "V4", "G4", "G5", "S2", "S6"]);

export default function BookingModal({ show, onClose, onConfirmBooking }) {
  const [selectedDate, setSelectedDate] = useState(DATES[0].id);
  const [selectedShowtime, setSelectedShowtime] = useState(show.showtimes[0]);
  const [selectedSeats, setSelectedSeats] = useState(["G3", "G6"]);
  const [confirmedTicket, setConfirmedTicket] = useState(null);

  const toggleSeat = (seatId) => {
    if (UNAVAILABLE_SEATS.has(seatId)) return;
    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((s) => s !== seatId)
        : prev.length >= 6
          ? prev
          : [...prev, seatId]
    );
  };

  const pricing = useMemo(() => {
    const subtotal = selectedSeats.reduce((sum, seatId) => {
      const tier = SEAT_ROWS.find((r) => r.seats.includes(seatId));
      return sum + Math.round(show.price * (tier ? tier.multiplier : 1));
    }, 0);
    const fee = selectedSeats.length > 0 ? Math.round(subtotal * 0.06) : 0;
    return { subtotal, fee, total: subtotal + fee };
  }, [selectedSeats, show.price]);

  const handleConfirm = () => {
    if (selectedSeats.length === 0) return;
    const dateObj = DATES.find((d) => d.id === selectedDate) || DATES[0];
    const ticket = {
      bookingId: `SQ-${Math.floor(100000 + Math.random() * 900000)}`,
      showTitle: show.title,
      image: show.image,
      venue: selectedShowtime.venue,
      time: selectedShowtime.time,
      format: selectedShowtime.format,
      dateLabel: `${dateObj.label}, ${dateObj.sub}`,
      seats: [...selectedSeats].sort(),
      total: pricing.total,
    };
    setConfirmedTicket(ticket);
    onConfirmBooking(ticket);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 backdrop-blur-sm sm:p-5"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-zinc-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Close */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking dialog"
          className="absolute right-4 top-4 z-20 rounded-full border border-zinc-200 bg-white/90 p-2 text-zinc-600 shadow-xs transition hover:bg-zinc-100 hover:text-zinc-900"
        >
          <CloseIcon className="h-4 w-4" />
        </button>

        {confirmedTicket ? (
          /* Confirmation E-Ticket View */
          <div className="p-6 sm:p-8">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 ring-1 ring-emerald-200">
                <CheckIcon className="h-7 w-7" />
              </div>
              <span className="mt-4 text-xs font-bold tracking-widest text-emerald-600 uppercase">
                Instant Entry Confirmed
              </span>
              <h2 className="font-display mt-1 text-2xl font-bold text-zinc-900">
                You&apos;re on the list!
              </h2>
              <p className="mt-1 text-sm text-zinc-500">
                Show this SceneQ pass at the venue gate—no paper printouts, no queue.
              </p>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-rose-200 bg-gradient-to-br from-rose-50/70 to-white">
              <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <img
                    src={confirmedTicket.image}
                    alt={confirmedTicket.showTitle}
                    className="h-20 w-14 rounded-xl object-cover shadow-sm ring-1 ring-zinc-200"
                  />
                  <div>
                    <div className="text-xs font-bold text-[#DF1827]">
                      {confirmedTicket.format}
                    </div>
                    <h3 className="font-display text-lg font-bold text-zinc-900">
                      {confirmedTicket.showTitle}
                    </h3>
                    <p className="mt-0.5 text-xs text-zinc-600">{confirmedTicket.venue}</p>
                    <p className="mt-1 text-xs font-semibold text-zinc-700">
                      {confirmedTicket.dateLabel} • {confirmedTicket.time}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-3 shadow-xs">
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-zinc-50 text-zinc-900">
                    <QrIcon className="h-10 w-10" />
                  </div>
                  <div className="text-left">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                      Pass ID
                    </div>
                    <div className="font-mono text-xs font-bold text-zinc-900">
                      {confirmedTicket.bookingId}
                    </div>
                    <div className="mt-1 text-[11px] font-bold text-[#DF1827]">
                      Seats: {confirmedTicket.seats.join(", ")}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-dashed border-rose-200 bg-rose-50/60 px-5 py-3 text-xs text-zinc-700">
                <span>Total Paid (incl. taxes)</span>
                <span className="font-display text-sm font-bold text-zinc-900">
                  ₹{confirmedTicket.total.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-full bg-[#DF1827] py-3 text-sm font-bold text-white shadow-md shadow-[#DF1827]/20 transition hover:bg-[#c51422] sm:w-auto sm:px-8"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          /* Selection Flow */
          <div>
            {/* Show Header */}
            <div className="flex gap-4 border-b border-zinc-200 bg-gradient-to-r from-rose-50 via-white to-white p-5 sm:p-6">
              <img
                src={show.image}
                alt={show.title}
                className="h-28 w-20 shrink-0 rounded-xl object-cover shadow-md ring-1 ring-zinc-200 sm:h-32 sm:w-24"
              />
              <div className="pr-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#DF1827]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#DF1827]">
                    {show.format}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-zinc-800">
                    <StarIcon className="h-3.5 w-3.5 text-[#DF1827]" />
                    {show.rating}
                  </span>
                  <span className="text-xs text-zinc-500">• {show.duration}</span>
                </div>
                <h2 className="font-display mt-1.5 text-xl font-bold text-zinc-900 sm:text-2xl">
                  {show.title}
                </h2>
                <p className="mt-1 text-xs font-medium text-zinc-500">
                  {show.genre} • {show.language}
                </p>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-600">
                  {show.description}
                </p>
              </div>
            </div>

            <div className="space-y-6 p-5 sm:p-6">
              {/* Date Picker */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-500">
                  <CalendarIcon className="h-3.5 w-3.5 text-[#DF1827]" />
                  1. Select Date
                </label>
                <div className="mt-2.5 grid grid-cols-4 gap-2">
                  {DATES.map((d) => {
                    const active = selectedDate === d.id;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setSelectedDate(d.id)}
                        className={`rounded-xl border px-3 py-2 text-center transition ${
                          active
                            ? "border-[#DF1827] bg-[#DF1827] text-white shadow-sm"
                            : "border-zinc-200 bg-zinc-50 text-zinc-800 hover:border-[#DF1827]/40"
                        }`}
                      >
                        <div className="text-xs font-bold">{d.label}</div>
                        <div
                          className={`text-[11px] ${active ? "text-rose-100" : "text-zinc-500"}`}
                        >
                          {d.sub}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Venue & Showtime */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-500">
                  <MapPinIcon className="h-3.5 w-3.5 text-[#DF1827]" />
                  2. Choose Venue &amp; Time
                </label>
                <div className="mt-2.5 space-y-2">
                  {show.showtimes.map((st) => {
                    const active = selectedShowtime.id === st.id;
                    return (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setSelectedShowtime(st)}
                        className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition ${
                          active
                            ? "border-[#DF1827] bg-rose-50/70"
                            : "border-zinc-200 bg-zinc-50/60 hover:border-[#DF1827]/40"
                        }`}
                      >
                        <div>
                          <div className="text-sm font-bold text-zinc-900">{st.venue}</div>
                          <div className="text-[11px] text-zinc-500">{st.format}</div>
                        </div>
                        <span
                          className={`rounded-lg px-3 py-1 text-xs font-bold ${
                            active
                              ? "bg-[#DF1827] text-white"
                              : "border border-zinc-200 bg-white text-zinc-800"
                          }`}
                        >
                          {st.time}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mini Interactive Seat Selector */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-500">
                    <TicketIcon className="h-3.5 w-3.5 text-[#DF1827]" />
                    3. Tap Seats (Max 6)
                  </label>
                  <div className="flex items-center gap-3 text-[11px] text-zinc-500">
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2.5 w-2.5 rounded-sm border border-zinc-300 bg-white" />
                      Available
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2.5 w-2.5 rounded-sm bg-[#DF1827]" />
                      Selected
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2.5 w-2.5 rounded-sm bg-zinc-200" />
                      Sold
                    </span>
                  </div>
                </div>

                <div className="mt-3 rounded-2xl border border-zinc-200 bg-zinc-50/80 p-4">
                  {/* Stage / Screen Indicator */}
                  <div className="mx-auto mb-5 w-3/4">
                    <div className="h-1.5 w-full rounded-full bg-gradient-to-r from-transparent via-[#DF1827] to-transparent opacity-85" />
                    <p className="mt-1 text-center text-[10px] font-bold tracking-widest text-zinc-400 uppercase">
                      Stage / Screen This Way
                    </p>
                  </div>

                  <div className="space-y-3">
                    {SEAT_ROWS.map((tier) => {
                      const tierPrice = Math.round(show.price * tier.multiplier);
                      return (
                        <div
                          key={tier.row}
                          className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="flex items-center justify-between sm:w-36">
                            <span className="text-xs font-bold text-zinc-700">
                              {tier.label}
                            </span>
                            <span className="text-[11px] font-semibold text-zinc-500">
                              ₹{tierPrice}
                            </span>
                          </div>
                          <div className="flex flex-wrap justify-center gap-1.5">
                            {tier.seats.map((seatId) => {
                              const isUnavailable = UNAVAILABLE_SEATS.has(seatId);
                              const isSelected = selectedSeats.includes(seatId);
                              return (
                                <button
                                  key={seatId}
                                  type="button"
                                  disabled={isUnavailable}
                                  onClick={() => toggleSeat(seatId)}
                                  className={`h-8 w-8 rounded-lg text-[11px] font-bold transition ${
                                    isUnavailable
                                      ? "cursor-not-allowed bg-zinc-200 text-zinc-400"
                                      : isSelected
                                        ? "bg-[#DF1827] text-white shadow-sm shadow-[#DF1827]/30"
                                        : "border border-zinc-300 bg-white text-zinc-700 hover:border-[#DF1827] hover:text-[#DF1827]"
                                  }`}
                                >
                                  {seatId}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Sticky Checkout Bar */}
              <div className="flex flex-col gap-3 rounded-2xl border border-rose-200 bg-rose-50/70 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="text-xs font-medium text-zinc-600">
                    {selectedSeats.length > 0
                      ? `${selectedSeats.length} seat${selectedSeats.length > 1 ? "s" : ""} (${selectedSeats.join(", ")}) • Incl. ₹${pricing.fee} fee`
                      : "Select at least 1 seat to continue"}
                  </div>
                  <div className="font-display mt-0.5 text-xl font-bold text-zinc-900">
                    ₹{pricing.total.toLocaleString("en-IN")}
                  </div>
                </div>

                <button
                  type="button"
                  disabled={selectedSeats.length === 0}
                  onClick={handleConfirm}
                  className="rounded-full bg-[#DF1827] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#DF1827]/25 transition hover:bg-[#c51422] disabled:cursor-not-allowed disabled:bg-zinc-300 disabled:text-zinc-500 disabled:shadow-none"
                >
                  Confirm &amp; Get Pass
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
