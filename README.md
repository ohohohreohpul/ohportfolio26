# OHOHPO — オ

**A film, projected in a terminal.** A cinematic, monochrome, ASCII-driven
portfolio built around the katakana オ mark.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
```

## The bill

- **Vite + React + TypeScript**
- **GSAP 3.15** — ScrollSmoother (inertia scroll), ScrollTrigger (scene
  slates, pinned manifesto, meters), SplitText (masked char reveals),
  ScrambleText (decode hovers)
- **Motion 12** — spring cursor, magnetic CTA, cursor-chasing preview panel
- **Zero images** — every visual is live canvas: the オ mark is rasterized
  from `src/assets/katakanaoh.svg` and re-rendered as a glyph grid at 60fps

## Scene list

| SCN | Section   | The trick                                                        |
| --- | --------- | ---------------------------------------------------------------- |
| —   | Preloader | The mark decodes out of character noise while a reel counter runs |
| 01  | Overture  | Interactive ASCII field — cursor spotlight, click ripples          |
| 02  | Reels     | Rows invert on hover; an ASCII "dailies" monitor chases the cursor |
| 03  | Manifesto | Pinned darkroom scrub; letterbox bars close in                     |
| 04  | Craft     | Department meters filled in `█▓░` glyphs                           |
| 05  | Fin       | Magnetic "SAY OH." + end credits                                   |

## Architecture notes

- `src/lib/asciiEngine.ts` — framework-agnostic canvas ASCII field
  (SVG → luminance grid → glyphs, pointer + ripple physics)
- `src/lib/sampleSvg.ts` — supersampled SVG rasterizer with fit/anchor control
- `src/lib/asciiPatterns.ts` — procedural glyph textures for reel previews
- `src/components/*` — one folder per scene, co-located CSS
- HUD timecode runs at 24fps and writes straight to the DOM — no re-renders
- `prefers-reduced-motion` collapses the smoother, grain flicker, and
  field animation to static frames
# oreoh2026port
