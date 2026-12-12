import React from "react";
import { CloseIcon, QrIcon, TicketIcon } from "./Icons";

export default function PassesModal({ passes, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-white/15 bg-[#121218] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#DF1827]/20 text-[#DF1827]">
              <TicketIcon className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-white">My SceneQ Passes</h2>
              <p className="text-xs text-zinc-400">Instant QR entry for your booked shows</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close passes"
            className="rounded-full p-2 text-zinc-400 transition hover:bg-white/10 hover:text-white"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {passes.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-10 text-center">
            <TicketIcon className="mx-auto h-8 w-8 text-zinc-500" />
            <h3 className="font-display mt-3 text-base font-semibold text-white">
              No passes booked yet
            </h3>
            <p className="mt-1 text-xs text-zinc-400">
              Pick any movie, concert, or comedy show and reserve your seats in seconds.
            </p>
          </div>
        ) : (
          <div className="mt-5 space-y-3">
            {passes.map((ticket) => (
              <div
                key={ticket.bookingId}
                className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={ticket.image}
                    alt={ticket.showTitle}
                    className="h-16 w-12 rounded-lg object-cover"
                  />
                  <div>
                    <div className="text-[11px] font-semibold text-[#ff5663]">
                      {ticket.bookingId}
                    </div>
                    <div className="font-display text-sm font-bold text-white">
                      {ticket.showTitle}
                    </div>
                    <div className="text-xs text-zinc-400">{ticket.venue}</div>
                    <div className="mt-0.5 text-[11px] font-medium text-zinc-300">
                      {ticket.dateLabel} • {ticket.time} • Seats {ticket.seats.join(", ")}
                    </div>
                  </div>
                </div>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-black">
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
