import type { ReactNode } from "react";

export function RoomFrame({ children }: { children: ReactNode }) {
  return (
    <section
      className="rise relative overflow-hidden rounded-[1.4rem] border px-6 py-8 sm:px-10 sm:py-10"
      style={{
        animationDelay: "0.12s",
        borderColor: "rgba(196,160,86,0.35)",
        background:
          "linear-gradient(165deg, var(--paper) 0%, var(--linen) 55%, #dcc4a0 100%)",
        boxShadow:
          "0 30px 80px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.45)",
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full opacity-40"
        style={{
          background:
            "radial-gradient(circle, var(--candle) 0%, transparent 70%)",
        }}
      />
      {children}
    </section>
  );
}
