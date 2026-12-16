import React from "react";
import { CloseIcon, QrIcon, TicketIcon } from "./Icons";

export default function PassesModal({ passes, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-zinc-200 bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-[#DF1827]">
              <TicketIcon className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-zinc-900">My SceneQ Passes</h2>
              <p className="text-xs text-zinc-500">Instant QR entry for your booked shows</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close passes"
            className="rounded-full p-2 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-900"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {passes.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 px-6 py-10 text-center">
            <TicketIcon className="mx-auto h-8 w-8 text-zinc-400" />
            <h3 className="font-display mt-3 text-base font-bold text-zinc-900">
              No passes booked yet
            </h3>
            <p className="mt-1 text-xs text-zinc-500">
              Pick any movie, concert, or comedy show and reserve your seats in seconds.
            </p>
          </div>
        ) : (
          <div className="mt-5 space-y-3">
            {passes.map((ticket) => (
              <div
                key={ticket.bookingId}
                className="flex items-center justify-between gap-4 rounded-2xl border border-zinc-200 bg-rose-50/40 p-4"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={ticket.image}
                    alt={ticket.showTitle}
                    className="h-16 w-12 rounded-lg object-cover shadow-xs"
                  />
                  <div>
                    <div className="text-[11px] font-bold text-[#DF1827]">
                      {ticket.bookingId}
                    </div>
                    <div className="font-display text-sm font-bold text-zinc-900">
                      {ticket.showTitle}
                    </div>
                    <div className="text-xs text-zinc-600">{ticket.venue}</div>
                    <div className="mt-0.5 text-[11px] font-semibold text-zinc-700">
                      {ticket.dateLabel} • {ticket.time} • Seats {ticket.seats.join(", ")}
                    </div>
                  </div>
                </div>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-900 shadow-xs">
                  <QrIcon className="h-8 w-8" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
