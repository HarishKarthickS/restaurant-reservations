"use client";

import { useEffect, useMemo, useState } from "react";
import {
  cancelReservation,
  confirmReservation,
  copperSpoon,
  loadBook,
  persistBook,
  resetBook,
  seedReservations,
  SERVICE_DATE,
  type BookState,
} from "@/data";
import type { BookingDraft } from "@/domain";
import { BookNotice } from "./BookNotice";
import { DateStrip } from "./DateStrip";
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
  const [flash, setFlash] = useState<{ tone: "error" | "ok"; text: string } | null>(
    null,
  );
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
      setFlash({ tone: "error", text: result.message });
      setBusy(false);
      return;
    }
    const reservations = [...book.reservations, result.reservation];
    persistBook(reservations);
    setBook({ ...book, reservations });
    setDraft({ ...emptyDraft, slotId: draft.slotId, partySize: draft.partySize });
    setFlash({
      tone: "ok",
      text: `Reservation confirmed for ${result.reservation.guestName}.`,
    });
    setBusy(false);
  }

  function crossOut(id: string) {
    const result = cancelReservation(book.reservations, id);
    if (!result.ok) {
      setFlash({ tone: "error", text: result.message });
      return;
    }
    persistBook(result.reservations);
    setBook({ ...book, reservations: result.reservations });
    setFlash({ tone: "ok", text: "Reservation cancelled." });
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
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
      <div className="flex flex-col gap-7">
        <div className="grid gap-6 sm:grid-cols-2">
          <PartySize
            restaurant={book.restaurant}
            draft={draft}
            onParty={(partySize) => {
              setFlash(null);
              setDraft((current) => ({ ...current, partySize }));
            }}
          />
          <DateStrip date={book.date} />
        </div>
        <TimePicker
          restaurant={book.restaurant}
          draft={draft}
          onPickSlot={(slotId) => {
            setFlash(null);
            setDraft((current) => ({ ...current, slotId }));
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
        {flash ? <BookNotice tone={flash.tone}>{flash.text}</BookNotice> : null}
        <p className="text-sm text-muted">
          {confirmed.length}{" "}
          {confirmed.length === 1 ? "reservation" : "reservations"} tonight
        </p>
        <button
          type="button"
          onClick={() => {
            setBook(resetBook());
            setDraft(emptyDraft);
            setFlash({
              tone: "ok",
              text: "Seed reservations restored.",
            });
          }}
          className="self-start text-xs font-medium text-muted underline underline-offset-4 hover:text-ink"
        >
          Restore seed reservations
        </button>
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
