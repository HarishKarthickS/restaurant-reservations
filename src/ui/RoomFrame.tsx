import type { ReactNode } from "react";

export function RoomFrame({ children }: { children: ReactNode }) {
  return (
    <section
      className="rise-in rounded-2xl border border-line bg-paper px-5 py-6 sm:px-8 sm:py-8"
      style={{ animationDelay: "0.08s" }}
    >
      {children}
    </section>
  );
}
