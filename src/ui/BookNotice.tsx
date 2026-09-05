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
      className="rounded-lg border px-3 py-2 text-sm leading-6"
      style={{
        borderColor: error ? "var(--accent)" : "var(--line)",
        background: error ? "rgba(227, 28, 61, 0.06)" : "var(--canvas)",
        color: error ? "var(--accent)" : "var(--ink)",
      }}
    >
      {children}
    </p>
  );
}

export function EmptyBook() {
  return (
    <div className="rounded-xl border border-dashed border-line px-5 py-8 text-center">
      <p className="font-[family-name:var(--font-display)] text-xl text-ink">
        No reservations yet
      </p>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
        Pick a table, party size, and time, then add a guest name to confirm.
      </p>
    </div>
  );
}

export function FullSeating() {
  return (
    <p className="mt-3 text-sm text-accent">
      Every table is booked for this time. Try another slot.
    </p>
  );
}
