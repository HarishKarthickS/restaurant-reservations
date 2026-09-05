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
      <legend className="text-[0.68rem] tracking-[0.32em] uppercase text-[color:var(--wine)]">
        Seating
      </legend>
      <p className="mb-3 font-[family-name:var(--font-display)] text-2xl italic">
        When should we hold it?
      </p>
      <div className="grid grid-cols-4 gap-2">
        {restaurant.slots.map((slot) => {
          const selected = draft.slotId === slot.id;
          return (
            <button
              key={slot.id}
              type="button"
              onClick={() => onPickSlot(slot.id)}
              className="rounded-md border px-2 py-2.5 text-sm tracking-wide transition"
              style={{
                borderColor: selected ? "var(--wine)" : "rgba(38,20,14,0.18)",
                background: selected ? "var(--wine)" : "transparent",
                color: selected ? "var(--paper)" : "var(--ink)",
              }}
            >
              {slot.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
