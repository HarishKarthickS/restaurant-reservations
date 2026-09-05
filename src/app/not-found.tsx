import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 text-center">
      <p className="text-[0.72rem] font-semibold tracking-[0.28em] uppercase text-[color:var(--tomato)]">
        404
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-5xl text-[color:var(--chalk)]">
        That box is not on the board
      </h1>
      <p className="mt-4 text-base leading-7 text-[color:var(--chalk-muted)]">
        The page you asked for never made the seating chart. Come back to the
        specials board and we will find you a cover.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-sm px-5 py-3 text-sm tracking-[0.14em] uppercase"
        style={{ background: "var(--tomato)", color: "var(--chalk)" }}
      >
        Back to the board
      </Link>
    </main>
  );
}
