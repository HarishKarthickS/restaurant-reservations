import { copperSpoon } from "@/data";
import { Masthead } from "@/ui/Masthead";
import { ReservationDesk } from "@/ui/ReservationDesk";
import { RoomFrame } from "@/ui/RoomFrame";

export default function Home() {
  return (
    <main className="relative mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
      <Masthead restaurant={copperSpoon} />
      <RoomFrame>
        <ReservationDesk />
      </RoomFrame>
      <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-6 text-[color:var(--chalk-muted)]">
        {copperSpoon.kitchenNote}
      </p>
    </main>
  );
}
