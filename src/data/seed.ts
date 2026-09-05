import type { Reservation, Restaurant } from "@/domain";

export const SERVICE_DATE = "2026-09-05";

export const copperSpoon: Restaurant = {
  id: "copper-spoon",
  name: "The Copper Spoon",
  tagline: "Supper on Rue Market, by reservation only",
  neighborhood: "Rue Market",
  address: "14 Lampwick Lane",
  kitchenNote:
    "We plate one seating at a time. If you are late by twenty minutes, the table goes back to the walk-ins.",
  openLabel: "Kitchen 5:30–9:00 · last seating 9:00",
  minParty: 1,
  maxParty: 8,
  tables: [
    { id: "w1", label: "1", seats: 2, x: 12, y: 18, shape: "round", zone: "window" },
    { id: "w2", label: "2", seats: 2, x: 28, y: 18, shape: "round", zone: "window" },
    { id: "w3", label: "3", seats: 4, x: 46, y: 16, shape: "square", zone: "window" },
    { id: "b1", label: "4", seats: 2, x: 78, y: 22, shape: "booth", zone: "bar" },
    { id: "b2", label: "5", seats: 2, x: 90, y: 22, shape: "booth", zone: "bar" },
    { id: "g1", label: "6", seats: 4, x: 18, y: 52, shape: "square", zone: "garden" },
    { id: "g2", label: "7", seats: 6, x: 42, y: 54, shape: "round", zone: "garden" },
    { id: "g3", label: "8", seats: 4, x: 66, y: 52, shape: "square", zone: "garden" },
    { id: "g4", label: "9", seats: 8, x: 86, y: 58, shape: "round", zone: "garden" },
    { id: "w4", label: "10", seats: 4, x: 12, y: 82, shape: "booth", zone: "window" },
    { id: "w5", label: "11", seats: 2, x: 32, y: 84, shape: "round", zone: "window" },
    { id: "b3", label: "12", seats: 3, x: 78, y: 84, shape: "square", zone: "bar" },
  ],
  slots: [
    { id: "1730", label: "5:30", minutesFromOpen: 0 },
    { id: "1800", label: "6:00", minutesFromOpen: 30 },
    { id: "1830", label: "6:30", minutesFromOpen: 60 },
    { id: "1900", label: "7:00", minutesFromOpen: 90 },
    { id: "1930", label: "7:30", minutesFromOpen: 120 },
    { id: "2000", label: "8:00", minutesFromOpen: 150 },
    { id: "2030", label: "8:30", minutesFromOpen: 180 },
    { id: "2100", label: "9:00", minutesFromOpen: 210 },
  ],
};

export const seedReservations: Reservation[] = [
  {
    id: "res-anand",
    guestName: "Anand Rao",
    partySize: 2,
    tableId: "w1",
    slotId: "1900",
    date: SERVICE_DATE,
    status: "confirmed",
    note: "Anniversary — quiet if you can",
  },
  {
    id: "res-mira",
    guestName: "Mira Feldman",
    partySize: 6,
    tableId: "g2",
    slotId: "1830",
    date: SERVICE_DATE,
    status: "confirmed",
    note: "Birthday cake after mains",
  },
];
