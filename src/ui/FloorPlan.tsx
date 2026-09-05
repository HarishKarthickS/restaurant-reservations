"use client";

import type { CSSProperties } from "react";
import { FullSeating } from "./BookNotice";
import {
  occupiedTableIds,
  type BookingDraft,
  type Reservation,
  type Restaurant,
  type Table,
} from "@/domain";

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
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <p className="text-[0.68rem] font-semibold tracking-[0.16em] uppercase text-muted">
            Seating
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
            Choose a table
          </h2>
        </div>
        <ul className="hidden gap-4 text-xs font-medium text-muted sm:flex">
          <li>Window</li>
          <li>Garden</li>
          <li className="text-accent">Bar</li>
        </ul>
      </div>
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-line bg-canvas">
        <p className="absolute left-4 top-3 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted">
          Lampwick Lane
        </p>
        <p className="absolute bottom-3 right-4 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted">
          Garden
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
              className="absolute -translate-x-1/2 -translate-y-1/2 disabled:cursor-not-allowed"
              style={{
                left: `${table.x}%`,
                top: `${table.y}%`,
              }}
              aria-label={`Table ${table.label}, seats ${table.seats}${busy ? ", booked" : ""}`}
            >
              <span
                className="flex items-center justify-center text-sm font-semibold tabular-nums"
                style={tableStyle(table, selected, busy, tooSmall)}
              >
                {busy ? "—" : table.label}
              </span>
              <span className="mt-1 block text-center text-[0.65rem] text-muted">
                {busy ? "Booked" : `${table.seats}`}
              </span>
            </button>
          );
        })}
      </div>
      {taken.size >= restaurant.tables.length ? <FullSeating /> : null}
    </div>
  );
}

function tableStyle(
  table: Table,
  selected: boolean,
  busy: boolean,
  tooSmall: boolean,
): CSSProperties {
  const booth = table.shape === "booth";
  const large = table.seats >= 6;
  const width = booth ? 56 : large ? 58 : 44;
  const height = booth ? 36 : large ? 58 : 44;
  const radius = table.shape === "round" ? 999 : booth ? 10 : 8;

  return {
    width,
    height,
    borderRadius: radius,
    border: `1px solid ${busy ? "#d4d4d4" : selected ? "var(--accent)" : "var(--line)"}`,
    background: busy
      ? "#ececec"
      : selected
        ? "var(--accent)"
        : "var(--paper)",
    color: busy ? "var(--muted)" : selected ? "var(--paper)" : "var(--ink)",
    opacity: tooSmall && !selected ? 0.4 : 1,
    boxShadow: selected ? "0 0 0 3px rgba(227, 28, 61, 0.18)" : "none",
  };
}
