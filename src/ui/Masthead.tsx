import type { Restaurant } from "@/domain";

export function Masthead({ restaurant }: { restaurant: Restaurant }) {
  return (
    <header className="rise-in mb-8">
      <p className="mb-2 text-[0.68rem] font-semibold tracking-[0.18em] uppercase text-accent">
        {restaurant.neighborhood}
      </p>
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-medium tracking-tight text-ink sm:text-5xl">
        {restaurant.name}
      </h1>
      <p className="mt-2 max-w-xl text-base text-muted">{restaurant.tagline}</p>
      <p className="mt-1 text-sm text-muted">
        {restaurant.address}
        <span className="mx-2 text-line">·</span>
        {restaurant.openLabel}
      </p>
    </header>
  );
}
