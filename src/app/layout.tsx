import type { Metadata } from "next";
import { DM_Sans, Newsreader } from "next/font/google";
import "./globals.css";

const display = Newsreader({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const body = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "The Copper Spoon — reservations",
  description:
    "Reserve a table at The Copper Spoon. Party size, date, time, confirm or cancel.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <header className="bg-ink text-paper">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-8">
            <span className="font-[family-name:var(--font-display)] text-lg tracking-tight">
              Reserve
            </span>
            <span className="text-[0.68rem] font-medium uppercase tracking-[0.16em] text-white/55">
              The Copper Spoon
            </span>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
