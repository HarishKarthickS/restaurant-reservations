"use client";

import { FullSeating } from "./BookNotice";
import {
  occupiedTableIds,
  type BookingDraft,
  type Reservation,
  type Restaurant,
  type Table,
} from "@/domain";

const zoneHue: Record<Table["zone"], string> = {
  window: "#6b1c26",
  garden: "#3d4a30",
  bar: "#8a6230",
};

export function FloorPlan({
  restaurant,
  reservations,
  date,
  draft,
  onPickTable,
}: {
  restaurant: Restaurant;
  reservations: Reservation[];
  date: string;
  draft: BookingDraft;
  onPickTable: (tableId: string) => void;
}) {
  const taken = occupiedTableIds(reservations, draft.slotId, date);

  return (
    <div>
      <div className="mb-3 flex items-end justify-between gap-4">
        <div>
          <p className="text-[0.68rem] tracking-[0.32em] uppercase text-[color:var(--wine)]">
            Tonight&apos;s floor
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl italic text-[color:var(--ink)]">
            Pick a table
          </h2>
        </div>
        <ul className="hidden gap-3 text-[0.7rem] tracking-[0.12em] uppercase text-[color:var(--smoke)] sm:flex">
          <li>Window</li>
          <li>Garden</li>
          <li>Bar</li>
        </ul>
      </div>
      <div
        className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border"
        style={{
          borderColor: "rgba(38,20,14,0.18)",
          background:
            "repeating-linear-gradient(90deg, rgba(61,74,48,0.07) 0 12px, transparent 12px 24px), linear-gradient(180deg, #d8c09a, #c9ab82)",
        }}
      >
        <p className="absolute left-3 top-2 text-[0.62rem] tracking-[0.28em] uppercase text-[color:var(--olive)]">
          Lampwick Lane
        </p>
        <p className="absolute bottom-2 right-3 text-[0.62rem] tracking-[0.28em] uppercase text-[color:var(--wine)]">
          Garden court
        </p>
        {restaurant.tables.map((table) => {
          const selected = draft.tableId === table.id;
          const busy = taken.has(table.id);
          const tooSmall = draft.partySize > table.seats;
          return (
            <button
              key={table.id}
              type="button"
              disabled={busy}
              onClick={() => onPickTable(table.id)}
              className="absolute -translate-x-1/2 -translate-y-1/2 transition duration-200 disabled:cursor-not-allowed"
              style={{
                left: `${table.x}%`,
                top: `${table.y}%`,
              }}
              aria-label={`Table ${table.label}, seats ${table.seats}${busy ? ", taken" : ""}`}
            >
              <span
                className="flex items-center justify-center border-2 font-[family-name:var(--font-display)] text-lg font-semibold shadow-md"
                style={{
                  width: table.shape === "booth" ? 56 : table.seats >= 6 ? 64 : 48,
                  height: table.shape === "booth" ? 36 : table.seats >= 6 ? 64 : 48,
                  borderRadius:
                    table.shape === "round"
                      ? "999px"
                      : table.shape === "booth"
                        ? "10px 10px 4px 4px"
                        : "8px",
                  background: busy
                    ? "rgba(138,58,50,0.35)"
                    : selected
                      ? "var(--candle)"
                      : "rgba(241,226,200,0.92)",
                  borderColor: busy
                    ? "var(--taken)"
                    : selected
                      ? "var(--wine)"
                      : zoneHue[table.zone],
                  color: busy ? "var(--wine-deep)" : "var(--ink)",
                  opacity: tooSmall && !selected ? 0.55 : 1,
                  transform: selected ? "scale(1.08)" : "none",
                }}
              >
                {table.label}
              </span>
              <span className="mt-1 block text-center text-[0.62rem] text-[color:var(--ink)]/70">
                {busy ? "held" : `${table.seats} seats`}
              </span>
            </button>
          );
        })}
      </div>
      {taken.size >= restaurant.tables.length ? <FullSeating /> : null}
    </div>
  );
}
