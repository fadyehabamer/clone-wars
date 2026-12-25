# Real Madrid front page, redesigned

An unofficial redesign concept of the Real Madrid home page, built for practice. It is not affiliated with or endorsed by Real Madrid C.F.

Live: [real-madrid-concept.vercel.app](https://real-madrid-concept.vercel.app)

Stack: React 19, TypeScript, Vite, hand-written CSS (no CSS framework).

## Run it

```sh
npm install
npm run dev      # local dev server
npm run build    # type-check and production build
npm run lint
npm test         # click-through of the page in a simulated DOM, plus data checks
```

## The idea: Estadio

In geometry a pill shape is called a stadium, and the Bernabéu's facade is made of long steel bands. The page is built from that one shape: photos, buttons, chips, portraits and the highlighted table row are all stadiums.

- **Colour** is defined in `src/index.css`: white for the shirt, steel greys for the facade, royal navy for text, and morado (the club's historic purple) as the accent. Gold appears only on honours.
- **Night colours** turn the same tokens over (`:root[data-theme='night']`): the page goes to deep navy and the ink to white. The header button switches, and the choice is remembered.
- **Type** is one variable family, Archivo, used across its width axis. Scoreboard data is condensed, statements are expanded. In the hero the two team names are fitted to the line by `src/hooks/useFitLines.ts`.

## Sections

| Section | File | Notes |
| --- | --- | --- |
| Hero | `components/Hero.tsx` | Next match, countdown, photo in four bands |
| Matches | `components/Matches.tsx` | Fixtures and results, competition filter, LaLiga table, last-five form guide |
| Pick your seat | `components/Tickets.tsx` | Seat map of the Bernabéu, see below |
| Latest | `components/News.tsx` | Lead story and four more |
| First team | `components/Squad.tsx`, `PlayerDialog.tsx` | 26 players, filter by position, details on click |
| Pick your eleven | `components/Eleven.tsx` | Three shapes, eleven places, filled from the squad and remembered |
| On the bench | `components/Coaches.tsx` | Head coach, staff, four former coaches |
| Teams | `components/Teams.tsx` | First team, women, basketball, academy, each linking to its section |
| The women's team | `components/Women.tsx` | Four portraits and the full squad of 24 by position |
| Basketball | `components/Basketball.tsx` | Photo, three trophy counts, roster of 18 |
| Since 1902 | `components/History.tsx` | Eleven moments on a rail that fills as you scroll |
| Legends | `components/Legends.tsx` | Ten players, 1953 to 2025 |
| The record books | `components/Records.tsx` | Top scorers, most matches, Ballon d'Or winners |
| El Clásico | `components/Clasico.tsx` | Wins, draws and defeats in every competition |
| Fifteen European Cups | `components/Honours.tsx` | One chip per winning season |
| Bernabéu tour | `components/Stadium.tsx` | |
| Getting to the Bernabéu | `components/Matchday.tsx` | Metro, bus, train, address and the ground in numbers |
| Tickets, membership, store | `components/Club.tsx` | |

## The seat map

`src/data/stadium.ts` builds a schematic of the bowl: four tiers, 26 blocks per tier, 104 in all. Straight blocks run along the stands and quarter-ring blocks fill the corners. On phones the same drawing is rotated upright.

The flow is match, then block, then up to six seats, then a reservation stub. Prices come from five categories (A to E) scaled by competition. Availability is generated from a hash of the match and block, so it is stable for one match and different for the next. Nothing is booked, stored or charged.

Once a block is chosen the panel adds two things:

- **The view from the block.** `src/data/seatView.ts` projects a 105 by 68 metre pitch in true perspective from where the block sits, at a height that grows with the tier. It is a sketch of angle and elevation, not a photograph.
- **Pick the best for me.** Choose a party size from one to six and `bestSeats` takes the free run nearest the pitch, then nearest the middle of the row.

The map itself is hidden from assistive technology. The Block select beside it offers the same choices, and seats are real buttons.

## Pick your eleven

`src/data/formations.ts` describes three shapes (4-3-3, 4-4-2, 4-2-3-1) as eleven places, each with a spot on the pitch and the positions it accepts. Choose a place, then a player from the list beside it. The next empty place is selected for you, a player picked twice moves, and changing shape keeps everyone who still fits. The eleven is kept in the browser and nowhere else.

## Two languages

The header switches the whole page between English and Spanish, and the choice is remembered.

- Interface strings live in `src/i18n/en.ts` and `src/i18n/es.ts`. A test fails if the two drift apart.
- Content that has both languages (news, rounds, legends, history) is written as `{ en, es }` beside the data it belongs to.
- Dates are formatted for the language in `src/data/format.ts`, always in Madrid time.

## Scroll effects

All of them live in `src/hooks/useScroll.ts` and are switched off for people who ask for reduced motion.

- `useInView` plays a reveal once: stadium tiers rising from the pitch, players walking out, the lead photo opening band by band, former coaches.
- `useScrollVar` ties a CSS variable `--p` to scroll position and leaves the rest to CSS: team names widen along the font's width axis as they pass mid-screen, the fifteen European Cups light up in order, the tour photo, the basketball photo and the coach's portrait open out.
- The record bars and the Clásico tally run out from the left the first time they come into view.
- The club history has a rail that fills as you scroll through it, and each year lights up as the rail reaches it.
- Legends pins on large screens and vertical scrolling carries the row sideways. On small screens it is a swipeable row.

## Content

Page content lives in `src/data/club.ts` (matches, news, honours), `src/data/people.ts` (squad, staff, legends), `src/data/playerFacts.ts` (the details shown when you open a player), `src/data/history.ts`, `src/data/sides.ts` (women's squad, basketball roster) and `src/data/records.ts` (records, El Clásico, the ground).

- Fixtures, results and standings were correct on 25 December 2026. Several January kick-off slots were still unconfirmed.
- The squad and coaching staff follow the club's Wikipedia article, last updated September 2026.
- Player details (birth date, height, previous club, league matches and goals for Madrid, senior caps) were read from each player's Wikipedia article on 25 December 2026. Each league record carries the date it was last updated there, and the dialog shows it. Arda Güler's caps did not parse and are left out.
- The women's squad follows the club's Wikipedia article as it stood on 25 August 2026, and the basketball roster follows the 2026–27 season article. Basketball players are listed with position and height.
- Goals and appearances records are from Wikipedia's list of Real Madrid records. That page dates its goals table 4 June 2023 and its appearances table 9 July 2025, so anything since is missing.
- El Clásico figures count competitive matches up to 25 October 2026.
- Metro line, bus routes, capacity and record crowd are from the stadium's Wikipedia article. The Cercanías walking time is an estimate.
- The history moments and all Spanish copy were written for this project and have not been reviewed by a native speaker.
- News and promotional copy, ticket prices and seat availability are illustrative.

The hero always shows the next fixture that has not kicked off yet.

## Image credits

The Real Madrid crest and name are trademarks of Real Madrid C.F., used here in a non-commercial practice project.

All photos are from Wikimedia Commons, resized, cropped and (for portraits) shown in black and white.

| File | Author | Licence |
| --- | --- | --- |
| `photos/tifo.webp` | [Zoser](https://commons.wikimedia.org/wiki/File:Estadio_Santiago_Bernab%C3%A9u_Madrid.jpg) | CC BY 4.0 |
| `photos/bowl.webp`, `ring.webp`, `roof.webp`, `scoreboard.webp`, `stands.webp` | [Daniel from Glasgow](https://commons.wikimedia.org/wiki/File:Estadio_Santiago_Bernabeu_(53988637843).jpg) | CC BY 2.0 |
| `photos/basket.webp`, `basket-wide.webp` | [Zafer](https://commons.wikimedia.org/wiki/File:Real_Madrid_Baloncesto_Euroleague_20260409_(1).jpg) | CC BY 4.0 |
| `people/*.webp` | 39 portraits, each credited in `src/data/portraitCredits.ts` and in the page footer | Various CC and public domain |

The four large photos also come in a smaller size (`-880`, `-640`) for phones.

Carlos Espí and Thiago Pitarch have no freely licensed photo, so their cards show the shirt number instead. In the women's squad only some players have one, so four are shown as portraits and everyone is in the list.

## Tests

`npm test` runs Vitest with jsdom. `src/test/app.test.tsx` renders the whole page and clicks through it: sections and in-page links, the seat map through to the reservation stub, the best-seat picker, the squad filter and player dialog, picking an eleven and changing shape, the record views, the Clásico table, the language switch and the night colours. `src/test/data.test.ts` checks the data: both languages have the same entries, every player has details, each formation has eleven places, the Clásico rows add up to the totals, and a view can be sketched from every block.

These tests check behaviour and structure. They cannot tell you how the page looks, so layout and motion still need a look in a browser.
