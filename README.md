# Clone wars

Front pages of famous websites, redesigned for practice. One folder per site, each with its own look.

**See them all: [clone-wars-hub.vercel.app](https://clone-wars-hub.vercel.app)**

| # | Site | Live | Stack | Folder |
| --- | --- | --- | --- | --- |
| 01 | Real Madrid | [real-madrid-concept.vercel.app](https://real-madrid-concept.vercel.app) | React 19, TypeScript, Vite, hand-written CSS | [real-madrid](real-madrid) |
| 02 | InstaPay | [instapay-concept.vercel.app](https://instapay-concept.vercel.app) | React 19, TypeScript, Vite, hand-written CSS | [instapay](instapay) |

[![The Real Madrid redesign: the next match set in very large type above a stadium photo cut into four bands](hub/previews/real-madrid.jpg)](https://real-madrid-concept.vercel.app)

## How the repository is laid out

```
index.html        the index page that lists every clone
hub/              its styles, script, font, previews and the list itself (clones.js)
scripts/          add-clone.sh, which sets up hosting for a new folder
real-madrid/      a clone: its own package.json, README and Vercel project
instapay/         another one
```

Each clone is a separate project on Vercel that builds from its own folder, and the index page is one more project that serves only `index.html` and `hub/`. All of them deploy when `main` is pushed. A push that does not touch a folder skips that folder's build.

## Run one

```sh
cd real-madrid
npm install
npm run dev
```

The index page needs no build. Open `index.html` through any local server, for example `npx serve .`

## Add a clone

1. Make a folder at the top of the repository and build the site in it, with its own `package.json`.
2. Commit and push, then set up hosting from the top of the repository:

   ```sh
   scripts/add-clone.sh spotify spotify-concept
   ```

   The first name is the folder, the second is the name the project gets on Vercel.
3. Save a 1200 by 630 preview as `hub/previews/<folder>.jpg`.
4. Add an entry to `hub/clones.js` and a row to the table above.
5. Commit and push. The new site and the index page both deploy.

## A note on the names

These are unofficial practice projects. They are not affiliated with or endorsed by the organisations whose sites they reimagine, and every name and logo belongs to its owner. Nothing here sells, books or collects anything.

The index page is set in [Bricolage Grotesque](https://github.com/ateliertriay/bricolage), used under the SIL Open Font License.
