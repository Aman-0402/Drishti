# Agent.md: Drishti

Sample opticians' website, one of the portfolio demos. React, TypeScript, Vite 8, three.js, lucide-react, plain CSS in `src/index.css`. No Tailwind. Look: bright and clinical-warm. Cool paper, deep blue ink, one lens-teal, serif headings (Instrument Serif) that come into focus, Hanken Grotesk for text, pill buttons and hairlines.

## Rules

- **Commit and push to `origin/main` after every change**, without waiting to be asked.
- **No co-author.** No `Co-Authored-By` line or any other co-author or tool attribution in commits.
- Add an entry to "Progress" below with every change, and keep "Still to do" current.
- Keep `noindex`. No real shop's name, prices or photos, no invented reviews or ratings. No online payment. Nothing here is medical advice: the prescription reader and the signs list say so.
- This repository is public: no lead data, no secrets.
- Respect `prefers-reduced-motion`. Keep the page free of sideways scroll from 320px to 2560px.
- Content width is 1450px (`.wrap` in `src/index.css`). Phones matter most: check every change at 390px.
- The footer ends with the domain line: "On a real site you buy your own domain, in your own name and with your own ID, for the years you choose. The domain, its renewals and any legal matter about it are yours, not ours." (same meaning as `DOMAIN_NOTE` in the freelancer repo's `src/content/packages.ts`; owner's words, 2026-12-31). Keep it in the footer of every page and in any new demo built from this one.

## Commands

`npm run dev` (:5198), `npm test`, `npm run check`, `npm run build`. To preview the build: `npx vite preview --base /Drishti/` (in Git Bash put `MSYS_NO_PATHCONV=1` first). A push to `main` deploys through `.github/workflows/pages.yml`.

## Map

| File | What |
|---|---|
| `src/site.ts` | All content: shapes, finishes, sizes, lens types, index, coatings, face shapes, the eye test, FAQ |
| `src/logic.js` | Prescription reading (strongest meridian, lens index, rough lens thickness), the pair price, ready day (Sundays skipped), shareable address, the sample diary, WhatsApp messages (tests in `test/`) |
| `src/home3d/glasses.ts` | A pair built from curves: `DEFS` holds each shape's outline, rim and bridge; `makePair` builds it, `dress` changes the finish |
| `src/home3d/frame.ts` | The pair as a model: shape, finish and tint changes, folding on tap |
| `src/home3d/shop.ts` | The shop as a cut-away room |
| `src/home3d/studio.ts`, `view.ts` | Renderer and lights; one model on screen with drag to turn and tap (draws only while something moves and it is on screen) |
| `src/home3d/gear.ts` | Everything that is not a pair of glasses: ski and safety goggles, swim goggles, sport shield, the contact lens pack. `WAYS` holds each colourway; `visorPoint` bends a rounded rectangle round a cylinder for the lenses |
| `src/home3d/start.ts` | The start look, apart from `build.ts` so the page does not load three.js to read it |
| `src/home3d/stills.ts` | Dev only: the pictures in `public/photos/` (shapes, sunglasses, gear, shop) |
| `src/Stage.tsx` | A model in a frame: a picture first, live 3D on wide screens, "Turn it in 3D" on phones, and live as soon as the pair is changed |
| `src/Home.tsx`, `Frames.tsx` (builder), `Lenses.tsx`, `EyeTest.tsx`, `Collection.tsx` (24 pieces in five groups, each opening in a dialog with live 3D), `Pages.tsx` (About), `Widgets.tsx` (face finder, focus demo), `Calendar.tsx` | The pages |
| `src/Intro.tsx` | The loading page, once per visit: an eye chart that sharpens line by line (the reader goes 20/200 to 20/20) while fonts and the hero picture load, then the name, then an iris opens. Text and CSS only, no download. `?intro` replays it |

Each page is its own HTML file (`data-page` picks what to show). After changing how a model looks, redraw the pictures (`shoot()` in `stills.ts`, run from the dev server) .

## Progress

- 2026-12-23: a younger look. The home pair is now a see-through lilac "Bold round" instead of the dark tortoiseshell square, which read as an old person's frame. Two new shapes (Bold round, Soft oval) and three see-through candy finishes (Lilac glass, Mint glass, Sunset glass, with a pearly sheen on lilac and sunset) in `glasses.ts` and `site.ts`; stills for the hero, `shape-pop` and `shape-oval` redrawn with `shoot()`. Fourteen shapes, nine finishes, 24 collection pieces.
- 2026-12-23: upgrade. The 3D stage now has a toolbar (turn left and right, turn by itself, closer, back, reset; the first two are hidden under 384px, where dragging does it) and a softer studio backdrop (`view.ts` exposes `nudge`, `auto`, `zoom`, `reset`). Home gained a 20 second eye rest timer (`BreakTimer`) and a how-often-to-test guide by age (`AGES`); About gained two made-up team badges (`TEAM`, drawn, no photos). Bigger base type (1.125rem), a taller facts band and a footer with address and phone. The eye-chart loading page (`Intro.tsx`) is unchanged on purpose.
- 2026-12-22: `recover.ts` (a build plugin) adds `recover.js` to every page: if a script or stylesheet of the site 404s after a deploy (old cached HTML), the page reloads once by itself instead of staying blank.
- 2026-12-22: first version: opening film, home, builder with live price, prescription reader, eye test booking, gallery, about.
- 2026-12-22: collection page (22 pieces), six new frame shapes (hexagon, browline, wayfarer, butterfly, panto, smart), sport shield sunglasses, ski, safety and swim goggles, contact lenses; the opening film is replaced by an eye-chart loading page; three.js no longer loads with the page (main script 523 KB to 292 KB).

## Still to do

- A real shop's name, phone, address, prices and its own photos before use.

## Copyright header

Every source file starts with the copyright notice from LICENSE (`/*! ... */` in ts, tsx, js, mjs and css; an HTML comment in html). Put the same notice at the top of every new file and never remove it. Keep `LICENSE`, the README section and the package.json author and license fields.
