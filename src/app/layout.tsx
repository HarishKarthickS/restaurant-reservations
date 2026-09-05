import type { Metadata } from "next";
import { Kalam, Karla } from "next/font/google";
import "./globals.css";

const display = Kalam({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const body = Karla({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "The Copper Spoon — reservations",
  description:
    "Hold a table at The Copper Spoon. Floor plan, evening seatings, party size, confirm or cancel.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
