"use client";

import { FullSeating } from "./BookNotice";
import {
  occupiedTableIds,
  type BookingDraft,
  type Reservation,
  type Restaurant,
  type Table,
} from "@/domain";

const zoneStroke: Record<Table["zone"], string> = {
  window: "rgba(244,240,228,0.85)",
  garden: "rgba(196,214,188,0.9)",
  bar: "rgba(226,61,40,0.85)",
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
          <p className="text-[0.68rem] font-semibold tracking-[0.22em] uppercase text-[color:var(--tomato)]">
            Floor
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl text-[color:var(--chalk)]">
            Pick a box
          </h2>
        </div>
        <ul className="hidden gap-4 text-[0.7rem] tracking-[0.12em] uppercase text-[color:var(--chalk-muted)] sm:flex">
          <li>Window</li>
          <li>Garden</li>
          <li className="text-[color:var(--tomato)]">Bar</li>
        </ul>
      </div>
      <div
        className="relative aspect-[4/3] w-full overflow-hidden rounded-sm"
        style={{
          border: "2px dashed rgba(244,240,228,0.35)",
          background:
            "repeating-linear-gradient(0deg, transparent, transparent 27px, rgba(244,240,228,0.06) 28px), repeating-linear-gradient(90deg, transparent, transparent 27px, rgba(244,240,228,0.05) 28px), #143123",
        }}
      >
        <p className="absolute left-3 top-2 font-[family-name:var(--font-display)] text-sm text-[color:var(--chalk-muted)]">
          Lampwick Lane
        </p>
        <p className="absolute bottom-2 right-3 font-[family-name:var(--font-display)] text-sm text-[color:var(--tomato)]">
          garden court
        </p>
        {restaurant.tables.map((table) => {
          const selected = draft.tableId === table.id;
          const busy = taken.has(table.id);
          const tooSmall = draft.partySize > table.seats;
          const size = table.shape === "booth" ? 56 : table.seats >= 6 ? 64 : 48;
          return (
            <button
              key={table.id}
              type="button"
              disabled={busy}
              onClick={() => onPickTable(table.id)}
              className="absolute -translate-x-1/2 -translate-y-1/2 transition duration-150 disabled:cursor-not-allowed"
              style={{
                left: `${table.x}%`,
                top: `${table.y}%`,
              }}
              aria-label={`Table ${table.label}, seats ${table.seats}${busy ? ", taken" : ""}`}
            >
              <span
                className="flex items-center justify-center font-[family-name:var(--font-display)] text-lg font-bold"
                style={{
                  width: table.shape === "booth" ? 58 : size,
                  height: table.shape === "booth" ? 38 : size,
                  border: `2px solid ${busy ? "var(--held)" : selected ? "var(--chalk)" : zoneStroke[table.zone]}`,
                  background: busy
                    ? "rgba(196,69,50,0.18)"
                    : selected
                      ? "rgba(244,240,228,0.14)"
                      : "transparent",
                  color: busy ? "var(--held)" : "var(--chalk)",
                  opacity: tooSmall && !selected ? 0.45 : 1,
                  transform: selected ? "scale(1.06)" : "none",
                  boxShadow: selected ? "0 0 0 3px rgba(226,61,40,0.35)" : "none",
                }}
              >
                {busy ? "×" : table.label}
              </span>
              <span className="mt-1 block text-center text-[0.62rem] text-[color:var(--chalk-muted)]">
                {busy ? "held" : `${table.seats}`}
              </span>
            </button>
          );
        })}
      </div>
      {taken.size >= restaurant.tables.length ? <FullSeating /> : null}
    </div>
  );
}
