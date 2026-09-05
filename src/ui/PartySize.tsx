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
      <legend className="text-[0.68rem] font-semibold tracking-[0.22em] uppercase text-[color:var(--tomato)]">
        Covers
      </legend>
      <p className="mb-3 font-[family-name:var(--font-display)] text-2xl text-[color:var(--chalk)]">
        How many?
      </p>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => {
          const selected = draft.partySize === size;
          return (
            <button
              key={size}
              type="button"
              data-on={selected ? "true" : "false"}
              onClick={() => onParty(size)}
              className="chalk-box h-11 w-11 rounded-sm text-sm transition"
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
