# Let's Celebrate 🎉

A premium, cinematic celebration experience that plays out entirely from a single local JSON file — no backend required.

## Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Framer Motion (scene transitions, micro-interactions)
- GSAP (cinematic intro text choreography)
- Three.js — **lazy-loaded**, only downloaded when the fireworks finale scene mounts
- canvas-confetti

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build     # production build (runs tsc -b, then vite build)
npm run preview   # serve the production build locally
npm run lint       # oxlint
```

## Content

All content lives in [`public/celebration.json`](./public/celebration.json) — edit that file to personalize the experience (name, event type/date, message, background music URL, and photo URLs). No code changes needed.

```json
{
  "personName": "Sama",
  "eventType": "Birthday",
  "eventDate": "2003-07-31",
  "message": "...",
  "music": "https://...mp3",
  "photos": ["https://...jpg", "..."]
}
```

- `eventDate` is used to auto-calculate the age reached on that date's most recent anniversary.
- Broken photo URLs are skipped automatically — the slideshow never stalls.

## Experience flow

1. **Loading screen** — elegant preload while `celebration.json` is fetched.
2. **Cinematic intro** — GSAP-choreographed lines building anticipation.
3. **Gift box** — tap to open; triggers confetti and starts the background music (a real user gesture, so autoplay policies are respected).
4. **Name reveal** — the person's name in a glowing script font, with age auto-calculated from `eventDate`.
5. **Photo slideshow** — photos are shown in shuffled groups of 3, each group rendered in a randomly chosen premium layout (collage / triangle / overlapping polaroids / left-large-plus-two / horizontal). Photos are never fullscreen, always framed in gold/glass with volumetric glow, floating motion, Ken Burns zoom, and desktop mouse parallax. The animated ambient background stays visible throughout.
6. **Typewriter message** — the personal message types out character by character.
7. **Fireworks finale** — a lazy-loaded Three.js particle system.
8. **Replay + Share** — restart the whole experience, or share/copy the link.

## Notes

- The Three.js fireworks module is dynamically `import()`-ed (see `src/App.tsx`), so its ~500KB is only fetched right before the finale scene, never on initial load.
- Reduced-motion preferences are respected for the ambient particle field and global CSS transitions.
