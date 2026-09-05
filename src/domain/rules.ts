import type {
  BookingDraft,
  BookingProblem,
  Reservation,
  Restaurant,
  Table,
} from "./types";

export function findTable(
  restaurant: Restaurant,
  tableId: string | null,
): Table | undefined {
  if (!tableId) return undefined;
  return restaurant.tables.find((table) => table.id === tableId);
}

export function findSlot(restaurant: Restaurant, slotId: string | null) {
  if (!slotId) return undefined;
  return restaurant.slots.find((slot) => slot.id === slotId);
}

export function tableFitsParty(table: Table, partySize: number): boolean {
  return partySize > 0 && partySize <= table.seats;
}

export function isTableTaken(
  reservations: Reservation[],
  tableId: string,
  slotId: string,
  date: string,
  ignoreId?: string,
): boolean {
  return reservations.some(
    (reservation) =>
      reservation.status === "confirmed" &&
      reservation.tableId === tableId &&
      reservation.slotId === slotId &&
      reservation.date === date &&
      reservation.id !== ignoreId,
  );
}

export function occupiedTableIds(
  reservations: Reservation[],
  slotId: string | null,
  date: string,
): Set<string> {
  const taken = new Set<string>();
  if (!slotId) return taken;
  for (const reservation of reservations) {
    if (
      reservation.status === "confirmed" &&
      reservation.slotId === slotId &&
      reservation.date === date
    ) {
      taken.add(reservation.tableId);
    }
  }
  return taken;
}

export function validateDraft(
  restaurant: Restaurant,
  reservations: Reservation[],
  draft: BookingDraft,
  date: string,
): BookingProblem | null {
  if (!draft.tableId) {
    return {
      code: "pick-table",
      message: "Choose a table on the floor before we ink the book.",
    };
  }
  if (!draft.slotId) {
    return {
      code: "pick-time",
      message: "Pick a seating. The kitchen turns tables on the half hour.",
    };
  }
  const name = draft.guestName.trim();
  if (name.length < 2) {
    return {
      code: "name",
      message: "We need a name for the reservation slip — two letters at least.",
    };
  }
  if (
    draft.partySize < restaurant.minParty ||
    draft.partySize > restaurant.maxParty
  ) {
    return {
      code: "party-range",
      message: `Parties run from ${restaurant.minParty} to ${restaurant.maxParty} at The Copper Spoon.`,
    };
  }
  const table = findTable(restaurant, draft.tableId);
  if (!table || !tableFitsParty(table, draft.partySize)) {
    return {
      code: "table-too-small",
      message: table
        ? `Table ${table.label} only seats ${table.seats}. Pull a larger one, or split the party.`
        : "That table is not on tonight’s floor.",
    };
  }
  if (isTableTaken(reservations, draft.tableId, draft.slotId, date)) {
    return {
      code: "taken",
      message: "That table is already spoken for at this seating. Try another.",
    };
  }
  return null;
}

export function canCancel(reservation: Reservation): boolean {
  return reservation.status === "confirmed";
}
