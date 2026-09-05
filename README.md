# restaurant-reservations

Hold a table at **The Copper Spoon**, a neighborhood bistro on Lampwick Lane. Pick a seat on the floor, an evening seating, a party size, then ink the slip. Cross a name out if plans change. The book is seeded with tonight’s names and stays in your browser.

This is a vertical slice: domain rules, seed data, and a zinc chalkboard UI (hand specials in Kalam, Karla copy, tomato chalk). No accounts, no kitchen printer.

![The Copper Spoon reservation floor](docs/floor.png)

## Run it

Need Node 20+.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You should see a dark-green specials board with chalk-box tables and seatings from 5:30 to 9:00, and two names already in the book (Anand Rao, Mira Feldman).

Hold a table: choose a free seat, a time, a cover count, a name, then **Hold the table**. **Cross out** frees it. **Restore seed book** wipes local changes.

```bash
npm run build
npm start
```

## Layout

- `src/domain` — tables, slots, party rules, double-booking checks
- `src/data` — The Copper Spoon seed + localStorage book
- `src/ui` — floor plan, time picker, slip, tonight’s list

Service date in the seed is 5 September 2026. Tables held for a seating dim on the floor.

## License

MIT
