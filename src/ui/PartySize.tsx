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
      <legend className="text-[0.68rem] font-semibold tracking-[0.16em] uppercase text-muted">
        Party
      </legend>
      <p className="mb-3 font-[family-name:var(--font-display)] text-2xl text-ink">
        Party size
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
              className="chip h-10 w-10 rounded-full text-sm tabular-nums transition"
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
