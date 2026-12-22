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

## Commands

`npm run dev` (:5198), `npm test`, `npm run check`, `npm run build`. To preview the build: `npx vite preview --base /Drishti/` (in Git Bash put `MSYS_NO_PATHCONV=1` first). A push to `main` deploys through `.github/workflows/pages.yml`.

## Map

| File | What |
|---|---|
| `src/site.ts` | All content: shapes, finishes, sizes, lens types, index, coatings, face shapes, the eye test, FAQ |
| `src/logic.js` | Prescription reading (strongest meridian, lens index, rough lens thickness), the pair price, ready day (Sundays skipped), shareable address, the sample diary, WhatsApp messages (tests in `test/`) |
| `src/home3d/glasses.ts` | A pair built from curves: `DEFS` holds each shape's outline, rim and bridge; `makePair` builds it, `dress` changes the finish |
| `src/home3d/frame.ts` | The pair as a model: shape, finish and tint changes, folding on tap, and `film(t)` for the opening film |
| `src/home3d/shop.ts` | The shop as a cut-away room |
| `src/home3d/studio.ts`, `view.ts` | Renderer and lights; one model on screen with drag to turn and tap (draws only while something moves and it is on screen) |
| `src/home3d/stills.ts`, `film.ts` | Dev only: the pictures in `public/photos/` and the opening film |
| `src/Stage.tsx` | A model in a frame: a picture first, live 3D on wide screens, "Turn it in 3D" on phones, and live as soon as the pair is changed |
| `src/Home.tsx`, `Frames.tsx` (builder), `Lenses.tsx`, `EyeTest.tsx`, `Pages.tsx` (Gallery, About), `Widgets.tsx` (face finder, focus demo), `Calendar.tsx` | The pages |
| `src/Intro.tsx` | Plays the film once per visit; the name sharpens with the film's clock; drawn lenses stand in if it cannot play; `?intro` replays it |

Each page is its own HTML file (`data-page` picks what to show). After changing how a model looks, redraw the pictures (`shoot()` in `stills.ts`, run from the dev server) and the film.

To remake the film: in the dev server call `const f = await mountFilm(960, 1.5)` from `src/home3d/film.ts`, save `f.frame(i / 30)` for each frame up to `LENGTH`, then encode with ffmpeg as H.264 (`-vf scale=960:720 -crf 28 -x264-params aq-mode=3:aq-strength=1.2 -pix_fmt yuv420p -movflags +faststart -an`, BT.709). Its last frame is the pair on the home page.

## Progress

- 2026-12-22: first version: opening film, home, builder with live price, prescription reader, eye test booking, gallery, about.

## Still to do

- A real shop's name, phone, address, prices and its own photos before use.
