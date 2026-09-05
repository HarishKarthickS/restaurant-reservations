import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-6 text-center">
      <p className="text-[0.72rem] font-semibold tracking-[0.18em] uppercase text-accent">
        404
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl text-ink">
        Page not found
      </h1>
      <p className="mt-4 text-base leading-7 text-muted">
        This page isn’t on the site. Head back to reservations to pick a table.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-paper"
      >
        Back to reservations
      </Link>
    </main>
  );
}
