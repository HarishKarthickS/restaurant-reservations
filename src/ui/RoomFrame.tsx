import type { ReactNode } from "react";

export function RoomFrame({ children }: { children: ReactNode }) {
  return (
    <section
      className="wipe-in zinc-frame relative overflow-hidden rounded-sm px-5 py-7 sm:px-9 sm:py-9"
      style={{ animationDelay: "0.1s" }}
    >
      <p
        aria-hidden
        className="pointer-events-none absolute right-4 top-3 font-[family-name:var(--font-display)] text-sm text-[color:var(--tomato)]"
      >
        wipe after close
      </p>
      {children}
    </section>
  );
}
