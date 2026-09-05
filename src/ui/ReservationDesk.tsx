"use client";

import { useEffect, useMemo, useState } from "react";
import {
  cancelReservation,
  confirmReservation,
  copperSpoon,
  loadBook,
  persistBook,
  seedReservations,
  SERVICE_DATE,
  type BookState,
} from "@/data";
import type { BookingDraft } from "@/domain";
import { FloorPlan } from "./FloorPlan";
import { PartySize } from "./PartySize";
import { ReservationSlip } from "./ReservationSlip";
import { TimePicker } from "./TimePicker";
import { TonightBook } from "./TonightBook";

const emptyDraft: BookingDraft = {
  tableId: null,
  slotId: "1900",
  partySize: 2,
  guestName: "",
  note: "",
};

export function ReservationDesk() {
  const [book, setBook] = useState<BookState>({
    restaurant: copperSpoon,
    date: SERVICE_DATE,
    reservations: seedReservations,
  });
  const [draft, setDraft] = useState<BookingDraft>(emptyDraft);
  const [flash, setFlash] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setBook(loadBook());
  }, []);

  const confirmed = useMemo(
    () => book.reservations.filter((item) => item.status === "confirmed"),
    [book.reservations],
  );

  function holdTable() {
    setBusy(true);
    const result = confirmReservation(book, draft);
    if (!result.ok) {
      setFlash(result.message);
      setBusy(false);
      return;
    }
    const reservations = [...book.reservations, result.reservation];
    persistBook(reservations);
    setBook({ ...book, reservations });
    setDraft({ ...emptyDraft, slotId: draft.slotId, partySize: draft.partySize });
    setFlash(`Table held for ${result.reservation.guestName}.`);
    setBusy(false);
  }

  function crossOut(id: string) {
    const result = cancelReservation(book.reservations, id);
    if (!result.ok) {
      setFlash(result.message);
      return;
    }
    persistBook(result.reservations);
    setBook({ ...book, reservations: result.reservations });
    setFlash("That table is back on the floor.");
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
      <FloorPlan
        restaurant={book.restaurant}
        reservations={book.reservations}
        date={book.date}
        draft={draft}
        onPickTable={(tableId) => {
          setFlash(null);
          setDraft((current) => ({ ...current, tableId }));
        }}
      />
      <div className="flex flex-col gap-6">
        <TimePicker
          restaurant={book.restaurant}
          draft={draft}
          onPickSlot={(slotId) => {
            setFlash(null);
            setDraft((current) => ({ ...current, slotId }));
          }}
        />
        <PartySize
          restaurant={book.restaurant}
          draft={draft}
          onParty={(partySize) => {
            setFlash(null);
            setDraft((current) => ({ ...current, partySize }));
          }}
        />
        <ReservationSlip
          restaurant={book.restaurant}
          draft={draft}
          busy={busy}
          onName={(guestName) => setDraft((current) => ({ ...current, guestName }))}
          onNote={(note) => setDraft((current) => ({ ...current, note }))}
          onConfirm={holdTable}
        />
        {flash ? (
          <p
            role="status"
            className="rounded-md border px-3 py-2 text-sm"
            style={{
              borderColor: "rgba(107,28,38,0.25)",
              background: "rgba(107,28,38,0.08)",
            }}
          >
            {flash}
          </p>
        ) : null}
        <p className="text-sm italic text-[color:var(--smoke)]">
          {confirmed.length} names in tonight&apos;s book.
        </p>
      </div>
      <div className="lg:col-span-2">
        <TonightBook
          restaurant={book.restaurant}
          reservations={book.reservations}
          onCancel={crossOut}
        />
      </div>
    </div>
  );
}
