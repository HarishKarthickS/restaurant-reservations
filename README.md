# restaurant-reservations

Hold a table at **The Copper Spoon**, a neighborhood bistro on Lampwick Lane. Pick a seat, party size, date, and time, then confirm. Cancel if plans change. The book is seeded with tonight’s names and stays in your browser.

This is a vertical slice: domain rules, seed data, and a Resy-style booking UI (Newsreader + DM Sans, black/white with one red accent). No accounts, no kitchen printer.

![The Copper Spoon reservation floor](docs/floor.png)

## Run it

Need Node 20+.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You should see a venue header, seating map, party size, date, time chips from 5:30 to 9:00, and two reservations already in the book (Anand Rao, Mira Feldman).

Hold a table: choose a free seat, a time, a party size, a name, then **Confirm reservation**. **Cancel** frees it. **Restore seed reservations** wipes local changes.

```bash
npm run build
npm start
```

## Layout

- `src/domain` — tables, slots, party rules, double-booking checks
- `src/data` — The Copper Spoon seed + localStorage book
- `src/ui` — seating map, time chips, confirm form, tonight’s list

Service date in the seed is 5 September 2026. Tables held for a seating dim on the floor.

## License

MIT
