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
      <legend className="text-[0.68rem] font-semibold tracking-[0.22em] uppercase text-[color:var(--tomato)]">
        Seatings
      </legend>
      <p className="mb-3 font-[family-name:var(--font-display)] text-2xl text-[color:var(--chalk)]">
        What time?
      </p>
      <div className="grid grid-cols-4 gap-2">
        {restaurant.slots.map((slot) => {
          const selected = draft.slotId === slot.id;
          return (
            <button
              key={slot.id}
              type="button"
              data-on={selected ? "true" : "false"}
              onClick={() => onPickSlot(slot.id)}
              className="chalk-box rounded-sm px-2 py-2.5 text-sm tracking-wide transition"
            >
              {slot.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
