"use client";

import { findSlot, findTable, type BookingDraft, type Restaurant } from "@/domain";

export function ReservationSlip({
  restaurant,
  draft,
  onName,
  onNote,
  onConfirm,
  busy,
}: {
  restaurant: Restaurant;
  draft: BookingDraft;
  onName: (value: string) => void;
  onNote: (value: string) => void;
  onConfirm: () => void;
  busy: boolean;
}) {
  const table = findTable(restaurant, draft.tableId);
  const slot = findSlot(restaurant, draft.slotId);

  return (
    <form
      className="relative"
      onSubmit={(event) => {
        event.preventDefault();
        onConfirm();
      }}
    >
      <p className="text-[0.68rem] tracking-[0.32em] uppercase text-[color:var(--wine)]">
        Reservation slip
      </p>
      <h2 className="mb-4 font-[family-name:var(--font-display)] text-3xl italic">
        Ink the book
      </h2>
      <label className="mb-3 block">
        <span className="mb-1 block text-[0.68rem] tracking-[0.2em] uppercase text-[color:var(--smoke)]">
          Name on the table
        </span>
        <input
          value={draft.guestName}
          onChange={(event) => onName(event.target.value)}
          placeholder="e.g. S. Iyer"
          className="w-full rounded-md border bg-white/40 px-3 py-2 outline-none"
          style={{ borderColor: "rgba(38,20,14,0.2)" }}
          autoComplete="name"
        />
      </label>
      <label className="mb-4 block">
        <span className="mb-1 block text-[0.68rem] tracking-[0.2em] uppercase text-[color:var(--smoke)]">
          Kitchen note
        </span>
        <textarea
          value={draft.note}
          onChange={(event) => onNote(event.target.value)}
          placeholder="Allergies, high chair, anniversary…"
          rows={2}
          className="w-full resize-none rounded-md border bg-white/40 px-3 py-2 outline-none"
          style={{ borderColor: "rgba(38,20,14,0.2)" }}
        />
      </label>
      <dl className="mb-5 grid grid-cols-3 gap-2 border-y py-3 text-sm" style={{ borderColor: "rgba(38,20,14,0.12)" }}>
        <div>
          <dt className="text-[0.62rem] uppercase tracking-[0.16em] text-[color:var(--smoke)]">
            Table
          </dt>
          <dd>{table ? table.label : "—"}</dd>
        </div>
        <div>
          <dt className="text-[0.62rem] uppercase tracking-[0.16em] text-[color:var(--smoke)]">
            Time
          </dt>
          <dd>{slot ? slot.label : "—"}</dd>
        </div>
        <div>
          <dt className="text-[0.62rem] uppercase tracking-[0.16em] text-[color:var(--smoke)]">
            Covers
          </dt>
          <dd>{draft.partySize}</dd>
        </div>
      </dl>
      <button
        type="submit"
        disabled={busy}
        className="w-full rounded-md py-3 text-sm tracking-[0.18em] uppercase transition hover:brightness-110 disabled:opacity-60"
        style={{ background: "var(--wine)", color: "var(--paper)" }}
      >
        Hold the table
      </button>
    </form>
  );
}
