import { copperSpoon } from "@/data";
import { Masthead } from "@/ui/Masthead";
import { RoomFrame } from "@/ui/RoomFrame";

export default function Home() {
  return (
    <main className="relative mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
      <Masthead restaurant={copperSpoon} />
      <RoomFrame>
        <p className="max-w-md font-[family-name:var(--font-body)] text-lg leading-8 text-[color:var(--ink)]/80">
          The floor is being set. Linen on the garden tables, brass numbers
          polished, the evening book still warm from last night&apos;s service.
        </p>
      </RoomFrame>
    </main>
  );
}
