# InstaPay front page, redesigned

An unofficial redesign concept of the InstaPay Egypt home page, built for practice. It is not affiliated with or endorsed by InstaPay, the Egyptian Banks Company (EBC) or the Central Bank of Egypt. It collects nothing and moves no money.

Live: [instapay-concept.vercel.app](https://instapay-concept.vercel.app)

Stack: React 19, TypeScript, Vite, hand-written CSS (no CSS framework).

## Run it

```sh
npm install
npm run dev      # local dev server
npm run build    # type-check and production build
npm run lint
npm test         # click-through of the page in a simulated DOM, plus data checks
```

## The idea: وصلت؟ وصلت.

After every transfer in Egypt someone asks "وصلت؟" (arrived?) and someone answers "وصلت" (arrived). The page opens on that exchange. The hero is set like the wordmark, at the size of a wall: one word, the double chevron, the other word. Before a transfer it is all purple. Sending opens the orange chevron until it floods the receiver's side, the amount crosses with it and lands as the receipt, and the question mark becomes a full stop. One transfer plays when the page loads.

- **Direction** is the design. The page is Arabic first and reads right to left; English flips it. One CSS variable, `--dir`, turns the chevrons, buttons and movement around.
- **Type** is Cairo, whose slant axis goes both ways, so headlines lean toward where the money is going in either language. The sign maker uses Aref Ruqaa, for the look of a hand-painted shop sign.
- **Colour** is the wordmark's own four (deep purple, lilac, salmon, orange), plus an ink and a wash made from the purple. Tokens are in `src/index.css`.

## Sections

| Section | File | Notes |
| --- | --- | --- |
| Hero | `components/Hero.tsx` | A demo transfer with a reason, an amount and a receipt |
| Ways to send | `components/Ways.tsx` | The five destinations and their steps in the app |
| Everyday | `components/Everyday.tsx` | Photos of daily life with an example amount and its fee |
| Fees | `components/Fees.tsx` | Calculator, fee curve, and a plan for amounts over the limits |
| Split the bill | `components/Split.tsx` | Requests that get paid one at a time |
| Bills | `components/Bills.tsx` | Tick off the month |
| Your sign | `components/Sign.tsx` | A payment address on cardboard, a wall or a shutter |
| Banks | `components/Banks.tsx` | 31 banks, searchable in both languages |
| Where is my money | `components/Status.tsx` | Successful, pending, rejected |
| Fine or a scam | `components/Safety.tsx` | Five messages to judge |
| Growth | `components/Growth.tsx` | One mark for each million users |
| Start, questions, get the app | `Start.tsx`, `Faq.tsx`, `Get.tsx` | |

Add `?lang=en` or `?lang=ar` to a link to choose the language.

## Content

- Limits, fees, the steps, the transfer states and the list of banks are from [instapay.eg](https://www.instapay.eg/), read on 31 December 2026. The rules are in `src/data/money.ts`.
- User and transfer totals are Central Bank of Egypt figures [reported by Ahram Online](https://english.ahram.org.eg/UI/Front/Inner.aspx?NewsContentID=581997) in November 2026.
- The splitting plan assumes transfers from one bank and fills each day's limit before moving to the next.
- Names, amounts and messages are made up. Sample numbers are all zeros.
- The scam quiz is general safety advice written for this project, not InstaPay's own wording.
- The Egyptian Arabic copy was written for this project and has not been reviewed by an editor.

## Credits

The InstaPay name and logo belong to their owner. The SVG wordmark was traced from the artwork on the official site. Bank logos are from the same site and belong to each bank.

Photos are from Wikimedia Commons, resized and cropped. A phone number painted on the cart in `seafront.webp` is blurred. The people in them have no connection to InstaPay.

| File | Author | Licence |
| --- | --- | --- |
| `seafront.webp`, `seafront-small.webp` | [Walaa shabeb](https://commons.wikimedia.org/wiki/File:Ice_cream_and_balloon_seller_in_Egypt,_2017.jpg) | CC BY-SA 4.0 |
| `microbus.webp` | [Wael.kenawey](https://commons.wikimedia.org/wiki/File:Microbus_driver_alex.jpg) | CC BY-SA 4.0 |
| `kiosk.webp` | [Simongandrew](https://commons.wikimedia.org/wiki/File:Cassettes_at_a_Cairo_Kiosk.jpg) | CC BY-SA 4.0 |
| `icecream.webp` | [Metwallyphotos](https://commons.wikimedia.org/wiki/File:01_Wiki_loves_Africa_2017_Egypt_Metwally_08.jpg) | CC BY-SA 4.0 |
| `oranges.webp` | [Francesco Gasparetti](https://commons.wikimedia.org/wiki/File:Flickr_-_Gaspa_-_Cairo,_piramidi_di_arance.jpg) | CC BY 2.0 |
| `barber.webp` | [Mohamed Eldor](https://commons.wikimedia.org/wiki/File:The_barber_shop.jpg) | CC BY-SA 4.0 |
| `balloons.webp` | [Hesham Ebaid](https://commons.wikimedia.org/wiki/File:Balloon_boy.jpg) | CC BY-SA 4.0 |
| `antiques.webp` | [Sherif Louis Kamel](https://commons.wikimedia.org/wiki/File:DSC01001-1-2-1-2.jpg) | CC BY-SA 4.0 |

Fonts: [Cairo](https://github.com/Gue3bara/Cairo) and [Aref Ruqaa](https://github.com/aliftype/aref-ruqaa), under the SIL Open Font License.

## Tests

`npm test` runs Vitest with jsdom. It clicks through every tool on the page in both languages and checks the fee, limit, splitting and search rules. It cannot tell you how the page looks, so layout and motion still need a look in a browser.
