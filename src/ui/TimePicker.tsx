"use client";

import type { BookingDraft, Restaurant } from "@/domain";

export function TimePicker({
  restaurant,
  draft,
  onPickSlot,
}: {
  restaurant: Restaurant;
  draft: BookingDraft;
  onPickSlot: (slotId: string) => void;
}) {
  return (
    <fieldset>
      <legend className="text-[0.68rem] font-semibold tracking-[0.16em] uppercase text-muted">
        Time
      </legend>
      <p className="mb-3 font-[family-name:var(--font-display)] text-2xl text-ink">
        Available times
      </p>
      <div className="flex flex-wrap gap-2">
        {restaurant.slots.map((slot) => {
          const selected = draft.slotId === slot.id;
          return (
            <button
              key={slot.id}
              type="button"
              data-on={selected ? "true" : "false"}
              onClick={() => onPickSlot(slot.id)}
              className="chip rounded-full px-3.5 py-2 text-sm tabular-nums transition"
            >
              {slot.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
