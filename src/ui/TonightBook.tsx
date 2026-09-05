"use client";

import { EmptyBook } from "./BookNotice";
import { findSlot, findTable, type Reservation, type Restaurant } from "@/domain";

export function TonightBook({
  restaurant,
  reservations,
  onCancel,
}: {
  restaurant: Restaurant;
  reservations: Reservation[];
  onCancel: (id: string) => void;
}) {
  const live = reservations.filter((item) => item.status === "confirmed");
  const cancelled = reservations.filter((item) => item.status === "cancelled");

  return (
    <aside
      className="mt-8 border-t pt-6"
      style={{ borderColor: "rgba(244,240,228,0.18)" }}
    >
      <p className="text-[0.68rem] font-semibold tracking-[0.22em] uppercase text-[color:var(--tomato)]">
        The board
      </p>
      <h2 className="mb-4 font-[family-name:var(--font-display)] text-3xl text-[color:var(--chalk)]">
        Names we are holding
      </h2>
      {live.length === 0 ? (
        <EmptyBook />
      ) : (
        <ul className="grid gap-2 sm:grid-cols-2">
          {live.map((reservation) => {
            const table = findTable(restaurant, reservation.tableId);
            const slot = findSlot(restaurant, reservation.slotId);
            return (
              <li
                key={reservation.id}
                className="chalk-box flex flex-wrap items-center justify-between gap-3 rounded-sm px-3 py-3"
              >
                <div>
                  <p className="font-[family-name:var(--font-display)] text-xl">
                    {reservation.guestName}
                  </p>
                  <p className="text-sm text-[color:var(--chalk-muted)]">
                    Table {table?.label ?? "?"} · {slot?.label} · {reservation.partySize}{" "}
                    {reservation.partySize === 1 ? "cover" : "covers"}
                    {reservation.note ? ` · ${reservation.note}` : ""}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onCancel(reservation.id)}
                  className="rounded-sm border px-3 py-1.5 text-[0.7rem] tracking-[0.12em] uppercase"
                  style={{ borderColor: "var(--tomato)", color: "var(--tomato)" }}
                >
                  Wipe off
                </button>
              </li>
            );
          })}
        </ul>
      )}
      {cancelled.length > 0 ? (
        <p className="mt-4 text-sm text-[color:var(--dust)]">
          {cancelled.length} wiped{" "}
          {cancelled.length === 1 ? "name" : "names"} tonight.
        </p>
      ) : null}
    </aside>
  );
}
