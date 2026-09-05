"use client";

import type { BookingDraft, Restaurant } from "@/domain";

export function PartySize({
  restaurant,
  draft,
  onParty,
}: {
  restaurant: Restaurant;
  draft: BookingDraft;
  onParty: (size: number) => void;
}) {
  const sizes = Array.from(
    { length: restaurant.maxParty - restaurant.minParty + 1 },
    (_, i) => i + restaurant.minParty,
  );

  return (
    <fieldset>
      <legend className="text-[0.68rem] tracking-[0.32em] uppercase text-[color:var(--wine)]">
        Party
      </legend>
      <p className="mb-3 font-[family-name:var(--font-display)] text-2xl italic">
        How many covers?
      </p>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => {
          const selected = draft.partySize === size;
          return (
            <button
              key={size}
              type="button"
              onClick={() => onParty(size)}
              className="h-11 w-11 rounded-full border text-sm transition"
              style={{
                borderColor: selected ? "var(--wine)" : "rgba(38,20,14,0.2)",
                background: selected ? "var(--olive)" : "rgba(255,255,255,0.28)",
                color: selected ? "var(--paper)" : "var(--ink)",
              }}
              aria-label={`${size} ${size === 1 ? "guest" : "guests"}`}
            >
              {size}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
