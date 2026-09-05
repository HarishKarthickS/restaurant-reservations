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
    <aside className="mt-8 border-t pt-6" style={{ borderColor: "rgba(38,20,14,0.12)" }}>
      <p className="text-[0.68rem] tracking-[0.32em] uppercase text-[color:var(--wine)]">
        The book
      </p>
      <h2 className="mb-4 font-[family-name:var(--font-display)] text-3xl italic">
        Names we are holding
      </h2>
      {live.length === 0 ? (
        <EmptyBook />
      ) : (
      <ul className="divide-y" style={{ borderColor: "rgba(38,20,14,0.1)" }}>
        {live.map((reservation) => {
          const table = findTable(restaurant, reservation.tableId);
          const slot = findSlot(restaurant, reservation.slotId);
          return (
            <li
              key={reservation.id}
              className="flex flex-wrap items-center justify-between gap-3 py-3"
            >
              <div>
                <p className="font-[family-name:var(--font-display)] text-xl">
                  {reservation.guestName}
                </p>
                <p className="text-sm text-[color:var(--smoke)]">
                  Table {table?.label ?? "?"} · {slot?.label} · {reservation.partySize}{" "}
                  {reservation.partySize === 1 ? "cover" : "covers"}
                  {reservation.note ? ` · ${reservation.note}` : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onCancel(reservation.id)}
                className="rounded-md border px-3 py-1.5 text-[0.7rem] tracking-[0.16em] uppercase"
                style={{ borderColor: "var(--wine)", color: "var(--wine)" }}
              >
                Cross out
              </button>
            </li>
          );
        })}
      </ul>
      )}
      {cancelled.length > 0 ? (
        <p className="mt-4 text-sm italic text-[color:var(--smoke)]">
          {cancelled.length} crossed out{" "}
          {cancelled.length === 1 ? "slip" : "slips"} tonight.
        </p>
      ) : null}
    </aside>
  );
}
