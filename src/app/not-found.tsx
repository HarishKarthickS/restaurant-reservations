import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 text-center">
      <p className="text-[0.72rem] tracking-[0.42em] uppercase text-[color:var(--brass)]">
        404
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-5xl italic text-[color:var(--paper)]">
        That table is not on the floor
      </h1>
      <p className="mt-4 font-[family-name:var(--font-body)] text-base leading-7 text-[color:var(--linen)]">
        The page you asked for never made the seating chart. Come back to the
        book and we will find you a cover.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-md px-5 py-3 text-sm tracking-[0.18em] uppercase"
        style={{ background: "var(--wine)", color: "var(--paper)" }}
      >
        Return to the book
      </Link>
    </main>
  );
}
