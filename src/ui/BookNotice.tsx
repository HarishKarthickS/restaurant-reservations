"use client";

export function BookNotice({
  tone,
  children,
}: {
  tone: "error" | "ok";
  children: string;
}) {
  const error = tone === "error";
  return (
    <p
      role={error ? "alert" : "status"}
      className="rounded-sm border px-3 py-2 text-sm leading-6"
      style={{
        borderColor: error ? "var(--tomato)" : "rgba(244,240,228,0.4)",
        background: error ? "rgba(226,61,40,0.12)" : "rgba(244,240,228,0.08)",
        color: error ? "var(--tomato)" : "var(--chalk)",
      }}
    >
      {children}
    </p>
  );
}

export function EmptyBook() {
  return (
    <div
      className="rounded-sm border border-dashed px-5 py-8 text-center"
      style={{ borderColor: "rgba(244,240,228,0.35)" }}
    >
      <p className="font-[family-name:var(--font-display)] text-2xl text-[color:var(--chalk)]">
        Board is wiped clean
      </p>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[color:var(--chalk-muted)]">
        First seating is at half past five. Circle a table box, a time box, and
        a name — we chalk it before the bread comes out.
      </p>
    </div>
  );
}

export function FullSeating() {
  return (
    <p className="mt-3 text-sm text-[color:var(--tomato)]">
      Every box at this seating is spoken for. Try the next half hour, or ask
      the garden for a later turn.
    </p>
  );
}
