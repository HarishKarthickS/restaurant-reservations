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
    <aside className="mt-2 border-t border-line pt-8">
      <p className="text-[0.68rem] font-semibold tracking-[0.16em] uppercase text-muted">
        Tonight
      </p>
      <h2 className="mb-4 font-[family-name:var(--font-display)] text-2xl text-ink">
        Reservations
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
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-canvas/60 px-4 py-3"
              >
                <div>
                  <p className="font-[family-name:var(--font-display)] text-lg">
                    {reservation.guestName}
                  </p>
                  <p className="text-sm text-muted">
                    Table {table?.label ?? "?"} · {slot?.label} · {reservation.partySize}{" "}
                    {reservation.partySize === 1 ? "guest" : "guests"}
                    {reservation.note ? ` · ${reservation.note}` : ""}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onCancel(reservation.id)}
                  className="rounded-full border border-line px-3 py-1.5 text-xs font-medium text-muted hover:border-accent hover:text-accent"
                >
                  Cancel
                </button>
              </li>
            );
          })}
        </ul>
      )}
      {cancelled.length > 0 ? (
        <p className="mt-4 text-sm text-muted">
          {cancelled.length} cancelled {cancelled.length === 1 ? "booking" : "bookings"}{" "}
          tonight.
        </p>
      ) : null}
    </aside>
  );
}
