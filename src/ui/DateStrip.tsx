"use client";

export function DateStrip({ date }: { date: string }) {
  const label = formatServiceDate(date);

  return (
    <fieldset>
      <legend className="text-[0.68rem] font-semibold tracking-[0.16em] uppercase text-muted">
        Date
      </legend>
      <p className="mb-3 font-[family-name:var(--font-display)] text-2xl text-ink">
        When
      </p>
      <button type="button" data-on="true" className="chip rounded-full px-4 py-2 text-sm">
        {label}
      </button>
    </fieldset>
  );
}

function formatServiceDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}
