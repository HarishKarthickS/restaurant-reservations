import {
  canCancel,
  type BookingDraft,
  type Reservation,
  type Restaurant,
  validateDraft,
} from "@/domain";
import { copperSpoon, seedReservations, SERVICE_DATE } from "./seed";

const STORAGE_KEY = "copper-spoon-book-v1";

function newId(): string {
  return `res-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export type BookState = {
  restaurant: Restaurant;
  date: string;
  reservations: Reservation[];
};

export function loadBook(): BookState {
  if (typeof window === "undefined") {
    return {
      restaurant: copperSpoon,
      date: SERVICE_DATE,
      reservations: seedReservations,
    };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        restaurant: copperSpoon,
        date: SERVICE_DATE,
        reservations: seedReservations,
      };
    }
    const parsed = JSON.parse(raw) as { reservations?: Reservation[] };
    if (!Array.isArray(parsed.reservations)) {
      throw new Error("bad book");
    }
    return {
      restaurant: copperSpoon,
      date: SERVICE_DATE,
      reservations: parsed.reservations,
    };
  } catch {
    return {
      restaurant: copperSpoon,
      date: SERVICE_DATE,
      reservations: seedReservations,
    };
  }
}

export function persistBook(reservations: Reservation[]): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ reservations, date: SERVICE_DATE }),
  );
}

export function confirmReservation(
  state: BookState,
  draft: BookingDraft,
): { ok: true; reservation: Reservation } | { ok: false; message: string } {
  const problem = validateDraft(
    state.restaurant,
    state.reservations,
    draft,
    state.date,
  );
  if (problem) {
    return { ok: false, message: problem.message };
  }
  const reservation: Reservation = {
    id: newId(),
    guestName: draft.guestName.trim(),
    partySize: draft.partySize,
    tableId: draft.tableId as string,
    slotId: draft.slotId as string,
    date: state.date,
    status: "confirmed",
    note: draft.note.trim(),
  };
  return { ok: true, reservation };
}

export function cancelReservation(
  reservations: Reservation[],
  id: string,
): { ok: true; reservations: Reservation[] } | { ok: false; message: string } {
  const current = reservations.find((item) => item.id === id);
  if (!current || !canCancel(current)) {
    return {
      ok: false,
      message: "That slip is already crossed out, or it was never in the book.",
    };
  }
  return {
    ok: true,
    reservations: reservations.map((item) =>
      item.id === id ? { ...item, status: "cancelled" as const } : item,
    ),
  };
}

export function resetBook(): BookState {
  const next = {
    restaurant: copperSpoon,
    date: SERVICE_DATE,
    reservations: seedReservations,
  };
  persistBook(next.reservations);
  return next;
}
