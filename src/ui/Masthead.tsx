import type { Restaurant } from "@/domain";

export function Masthead({ restaurant }: { restaurant: Restaurant }) {
  return (
    <header className="wipe-in mb-8 text-center">
      <p className="mb-2 text-[0.7rem] font-semibold tracking-[0.28em] uppercase text-[color:var(--tomato)]">
        Tonight&apos;s specials · {restaurant.neighborhood}
      </p>
      <h1 className="font-[family-name:var(--font-display)] text-5xl font-bold leading-none text-[color:var(--chalk)] sm:text-7xl">
        {restaurant.name}
      </h1>
      <p className="mx-auto mt-3 max-w-xl text-base text-[color:var(--chalk-muted)] sm:text-lg">
        {restaurant.tagline}
      </p>
      <p className="mt-2 font-[family-name:var(--font-display)] text-lg text-[color:var(--chalk)]">
        {restaurant.address}
      </p>
      <div className="mx-auto mt-5 h-[3px] w-24 rounded-full bg-[color:var(--tomato)]" />
      <p className="mt-4 text-[0.72rem] tracking-[0.18em] uppercase text-[color:var(--dust)]">
        {restaurant.openLabel}
      </p>
    </header>
  );
}
