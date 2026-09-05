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
      className="rounded-md border px-3 py-2 text-sm leading-6"
      style={{
        borderColor: error ? "rgba(107,28,38,0.4)" : "rgba(61,74,48,0.35)",
        background: error ? "rgba(107,28,38,0.1)" : "rgba(61,74,48,0.1)",
        color: error ? "var(--wine-deep)" : "var(--olive)",
      }}
    >
      {children}
    </p>
  );
}

export function EmptyBook() {
  return (
    <div
      className="rounded-xl border border-dashed px-5 py-8 text-center"
      style={{ borderColor: "rgba(38,20,14,0.22)" }}
    >
      <p className="font-[family-name:var(--font-display)] text-2xl italic">
        The book is still empty
      </p>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[color:var(--smoke)]">
        First seating is at half past five. Choose a table on the floor, a time,
        and a name — we will ink the slip before the bread comes out.
      </p>
    </div>
  );
}

export function FullSeating() {
  return (
    <p className="mt-3 text-sm italic text-[color:var(--wine)]">
      Every table at this seating is spoken for. Try the next half hour, or
      ask the garden for a later turn.
    </p>
  );
}
