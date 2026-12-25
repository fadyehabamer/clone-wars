// Every clone in the challenge, oldest first. To add one, copy an entry and fill it in.
//
//   name      the site that was redesigned
//   folder    its folder in this repository
//   live      where the redesign is deployed
//   original  the real site, for comparison
//   preview   a 1200 x 630 image in hub/previews/
//   alt       what the preview shows, for people who cannot see it
//   idea      one or two sentences on the new look
//   stack     what it is built with
//   added     the day it joined, as YYYY-MM-DD
window.clones = [
  {
    name: 'Real Madrid',
    folder: 'real-madrid',
    live: 'https://real-madrid-concept.vercel.app',
    original: 'https://www.realmadrid.com',
    preview: 'hub/previews/real-madrid.jpg',
    alt: 'The next match, Real Madrid against Getafe, set in very large type above a stadium photo cut into four rounded bands',
    idea: 'The front page built from one shape, the stadium. The next match leads, then a seat map of the Bernabéu, the squad, a pick-your-eleven board and the record books.',
    stack: 'React 19, TypeScript, Vite, hand-written CSS',
    added: '2026-12-25',
  },
]
