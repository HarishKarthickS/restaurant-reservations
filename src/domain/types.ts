export type TableShape = "round" | "square" | "booth";

export type DiningZone = "window" | "garden" | "bar";

export type Table = {
  id: string;
  label: string;
  seats: number;
  x: number;
  y: number;
  shape: TableShape;
  zone: DiningZone;
};

export type TimeSlot = {
  id: string;
  label: string;
  minutesFromOpen: number;
};

export type ReservationStatus = "confirmed" | "cancelled";

export type Reservation = {
  id: string;
  guestName: string;
  partySize: number;
  tableId: string;
  slotId: string;
  date: string;
  status: ReservationStatus;
  note: string;
};

export type Restaurant = {
  id: string;
  name: string;
  tagline: string;
  neighborhood: string;
  address: string;
  kitchenNote: string;
  openLabel: string;
  tables: Table[];
  slots: TimeSlot[];
  minParty: number;
  maxParty: number;
};

export type BookingDraft = {
  tableId: string | null;
  slotId: string | null;
  partySize: number;
  guestName: string;
  note: string;
};

export type BookingProblem =
  | { code: "pick-table"; message: string }
  | { code: "pick-time"; message: string }
  | { code: "name"; message: string }
  | { code: "party-range"; message: string }
  | { code: "table-too-small"; message: string }
  | { code: "taken"; message: string };
