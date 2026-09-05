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
      <p className="text-[0.68rem] font-semibold tracking-[0.22em] uppercase text-[color:var(--tomato)]">
        Specials slip
      </p>
      <h2 className="mb-4 font-[family-name:var(--font-display)] text-3xl text-[color:var(--chalk)]">
        Chalk the name
      </h2>
      <label className="mb-3 block">
        <span className="mb-1 block text-[0.68rem] tracking-[0.16em] uppercase text-[color:var(--dust)]">
          Guest
        </span>
        <input
          value={draft.guestName}
          onChange={(event) => onName(event.target.value)}
          placeholder="e.g. S. Iyer"
          className="chalk-box w-full rounded-sm bg-transparent px-3 py-2 outline-none placeholder:text-[color:var(--dust)]"
          autoComplete="name"
        />
      </label>
      <label className="mb-4 block">
        <span className="mb-1 block text-[0.68rem] tracking-[0.16em] uppercase text-[color:var(--dust)]">
          Kitchen note
        </span>
        <textarea
          value={draft.note}
          onChange={(event) => onNote(event.target.value)}
          placeholder="Allergies, high chair, anniversary…"
          rows={2}
          className="chalk-box w-full resize-none rounded-sm bg-transparent px-3 py-2 outline-none placeholder:text-[color:var(--dust)]"
        />
      </label>
      <dl
        className="mb-5 grid grid-cols-3 gap-2 border-y py-3 text-sm"
        style={{ borderColor: "rgba(244,240,228,0.18)" }}
      >
        <div>
          <dt className="text-[0.62rem] uppercase tracking-[0.16em] text-[color:var(--dust)]">
            Table
          </dt>
          <dd className="font-[family-name:var(--font-display)] text-lg">
            {table ? table.label : "—"}
          </dd>
        </div>
        <div>
          <dt className="text-[0.62rem] uppercase tracking-[0.16em] text-[color:var(--dust)]">
            Time
          </dt>
          <dd className="font-[family-name:var(--font-display)] text-lg">
            {slot ? slot.label : "—"}
          </dd>
        </div>
        <div>
          <dt className="text-[0.62rem] uppercase tracking-[0.16em] text-[color:var(--dust)]">
            Covers
          </dt>
          <dd className="font-[family-name:var(--font-display)] text-lg">
            {draft.partySize}
          </dd>
        </div>
      </dl>
      <button
        type="submit"
        disabled={busy}
        className="w-full rounded-sm py-3 text-sm font-semibold tracking-[0.14em] uppercase transition hover:brightness-110 disabled:opacity-60"
        style={{ background: "var(--tomato)", color: "var(--chalk)" }}
      >
        Hold the table
      </button>
    </form>
  );
}
