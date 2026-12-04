# spikardolra.github.io

Personal landing page of Thanaphant Phetcharat, full stack developer.
Live at <https://spikardolra.github.io> (English) and <https://spikardolra.github.io/th/> (Thai).

Built with Next.js (App Router, static export) and Tailwind CSS, deployed to GitHub Pages by GitHub Actions on every push to `main`.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # static site in ./out
```

## How it's put together

- `src/content/site.ts` — all copy in English and Thai. It mirrors the approved CV, so edit the CV first.
- `src/app/(en)` and `src/app/(th)/th` — two root layouts, so each page is served with the right `<html lang>`.
- `src/components/devices` — CSS device frames (phone, laptop, monitor) and the simulated screens shown in them. Every screen is an illustration with made-up content — never a client screenshot. Sizes are in `cqw`/`em`, so a frame scales like an image.
- `src/components/illustrations` — architecture diagrams (shown under each project's Details) that follow the theme tokens.
- `src/components/SmoothScroll.tsx` — Lenis smooth scrolling; off when the visitor prefers reduced motion.
- `src/components/LinkButton.tsx` — every call to action: `primary` (solid pill, arrow disc turns LIVE green on hover), `secondary` (outline pill), `text` (link whose underline fills on hover). Small controls (language, theme, Details) use `.round-btn`; status chips are filled, not outlined, so they never look clickable. Styles under "Buttons" in `globals.css`.
- `src/components/HeroBackground.tsx` — the hero's animated grainy gradient (`backgrounds/Grainient.tsx`, from React Bits, MIT + Commons Clause — keep its licence header). It loads as its own chunk after the page is up; colours come from `--hero-ramp` in `globals.css` (one list per theme), and `.hero-glow` is the still fallback. Reduced motion gets a still frame.
- `src/app/globals.css` — theme tokens for light and dark mode. Dark mode follows the system, and the toggle remembers the visitor's choice.
- `public/cv/` — web copies of the CV, without the phone number.

## Notes

Client work is confidential: projects are described without client names, screenshots or internal identifiers.
