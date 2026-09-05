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
      onSubmit={(event) => {
        event.preventDefault();
        onConfirm();
      }}
    >
      <p className="text-[0.68rem] font-semibold tracking-[0.16em] uppercase text-muted">
        Details
      </p>
      <h2 className="mb-4 font-[family-name:var(--font-display)] text-2xl text-ink">
        Confirm
      </h2>
      <label className="mb-3 block">
        <span className="mb-1 block text-xs font-medium text-muted">Guest name</span>
        <input
          value={draft.guestName}
          onChange={(event) => onName(event.target.value)}
          placeholder="e.g. S. Iyer"
          className="w-full rounded-lg border border-line bg-paper px-3 py-2.5 outline-none ring-accent/30 placeholder:text-muted/70 focus:ring-2"
          autoComplete="name"
        />
      </label>
      <label className="mb-4 block">
        <span className="mb-1 block text-xs font-medium text-muted">Note</span>
        <textarea
          value={draft.note}
          onChange={(event) => onNote(event.target.value)}
          placeholder="Allergies, high chair, anniversary…"
          rows={2}
          className="w-full resize-none rounded-lg border border-line bg-paper px-3 py-2.5 outline-none ring-accent/30 placeholder:text-muted/70 focus:ring-2"
        />
      </label>
      <dl className="mb-5 grid grid-cols-3 gap-2 border-y border-line py-3 text-sm">
        <div>
          <dt className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-muted">
            Table
          </dt>
          <dd className="mt-0.5 font-[family-name:var(--font-display)] text-lg">
            {table ? table.label : "—"}
          </dd>
        </div>
        <div>
          <dt className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-muted">
            Time
          </dt>
          <dd className="mt-0.5 font-[family-name:var(--font-display)] text-lg">
            {slot ? slot.label : "—"}
          </dd>
        </div>
        <div>
          <dt className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-muted">
            Guests
          </dt>
          <dd className="mt-0.5 font-[family-name:var(--font-display)] text-lg">
            {draft.partySize}
          </dd>
        </div>
      </dl>
      <button
        type="submit"
        disabled={busy}
        className="w-full rounded-full bg-accent py-3 text-sm font-semibold text-paper transition hover:brightness-110 disabled:opacity-60"
      >
        Confirm reservation
      </button>
    </form>
  );
}
