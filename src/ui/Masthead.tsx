import type { Restaurant } from "@/domain";

export function Masthead({ restaurant }: { restaurant: Restaurant }) {
  return (
    <header className="rise mb-8 text-center">
      <p className="mb-3 text-[0.72rem] tracking-[0.42em] uppercase text-[color:var(--brass)]">
        {restaurant.neighborhood} · {restaurant.address}
      </p>
      <h1
        className="font-[family-name:var(--font-display)] text-5xl font-semibold italic leading-none text-[color:var(--paper)] sm:text-7xl"
        style={{ textShadow: "0 2px 0 rgba(0,0,0,0.35)" }}
      >
        {restaurant.name}
      </h1>
      <p className="mx-auto mt-4 max-w-xl font-[family-name:var(--font-body)] text-base italic text-[color:var(--linen)] sm:text-lg">
        {restaurant.tagline}
      </p>
      <div
        className="mx-auto mt-6 h-px w-48"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--brass), transparent)",
        }}
      />
      <p className="mt-4 text-[0.7rem] tracking-[0.28em] uppercase text-[color:var(--smoke)]">
        {restaurant.openLabel}
      </p>
    </header>
  );
}
