# Parliament House — Cinematic Landing

A scroll-driven cinematic landing by **Dion Lintos**. As you scroll, a
canvas-painted WebP frame sequence scrubs through the making of a parliament —
from the photoreal exterior, into the blueprint elevation, down onto the
debating-chamber floor plan, up through a 3D wireframe of the room, into the
rendered committee chamber and grand room, and finally out along the marble
halls — while chapter text fades in and out over a pinned full-screen stage.

Built per the **Cinematic Landing SOP**: React 19 + Vite + Tailwind v4 + GSAP
ScrollTrigger + Lenis, with a canvas frame sequence for smooth video scrub.

## Stack

| Package           | Role                              |
| ----------------- | --------------------------------- |
| react / react-dom | UI framework + DOM renderer       |
| tailwindcss v4    | Styling (`@tailwindcss/vite`)     |
| gsap              | ScrollTrigger pin + scrub         |
| lenis             | Smooth wheel scroll               |
| vite              | Dev server + bundler              |
| playwright (dev)  | Headless browser for verification |

## Run

```bash
npm install
npm run dev        # http://localhost:5181
```

No environment variables, no API keys, no external services required.
Parliament House is pinned to port **5181** so it never collides with the other
cinematic-landing sites (Seed of Life 5177 … La Villa 5180).

## Asset pipeline (run once per source-video change)

The journey is a single 26s clip (3840×2160 @ 30fps). The source is HEVC with a
few damaged reference frames, so the still-image WebP encoder is forced
explicitly (the default `libwebp_anim` encoder buffers every frame and OOMs):

```bash
ffmpeg -y -err_detect ignore_err -i public/videos/mp4.mp4 \
  -vf "fps=30,scale=1280:720:flags=lanczos" \
  -c:v libwebp -q:v 80 -f image2 public/frames/f%03d.webp
```

This produces **781 WebP frames** (`f001.webp … f781.webp`, ~38 MB at 1280×720).

### Frame mapping rules — `src/components/FrameSequence.jsx`

- `FRAME_COUNT = 781` — total frames extracted.
- `MAX_FRAME_INDEX = 781` — the walk ends on a natural final frame (deep in the
  corridor), so the scrub uses the full sequence (per SOP: no loop tail).
- `SCRUB_END = 0.92` — the last 8% of scroll holds the final frame.

### Chapter beats — `src/components/CinematicLanding.jsx`

`at` is the scroll progress (0–1) where each chapter sits at full opacity, tuned
to the on-screen action, so `at ≈ (targetFrame / 780) × SCRUB_END`. Positions
deliberately skip the blank-grid wipe (~f225) and the smoky dissolves
(~f600–f660) between the rendered rooms:

| `at`  | Chapter               | On screen                                |
| ----- | --------------------- | ---------------------------------------- |
| 0.06  | 01 — The Idea         | photoreal exterior dissolving to drawing |
| 0.15  | 02 — The Blueprint    | full blueprint elevation                 |
| 0.23  | 03 — The Detail       | dimensioned wireframe, figures in margin |
| 0.33  | 04 — The Chamber      | top-down debating-chamber floor plan     |
| 0.42  | 05 — From Plan to Place | 3D wireframe of the chamber            |
| 0.52  | 06 — The Table        | rendered committee room                  |
| 0.63  | 07 — In Session       | committee room, alternate angle          |
| 0.81  | 08 — The Grand Room   | cream colonnaded grand chamber           |
| 0.90  | 09 — The Halls        | marble corridor, walking through         |

The pinned section runs for `+=12000` of scroll to give all 781 frames and nine
beats room to breathe; `Chapter.jsx` uses a `FADE` half-window of `0.075`.

## Structure

```
public/
  videos/mp4.mp4               source clip (copied from 0609.mp4)
  frames/f001.webp … f781.webp extracted WebP sequence
src/
  lib/smoothScroll.js          Lenis ↔ GSAP ticker wiring
  components/
    CinematicLanding.jsx       pinned section, chapters, intro/outro, progress bar
    FrameSequence.jsx          canvas-painted scrub
    Chapter.jsx                chapter text overlay
    ChapterIndicator.jsx       right-side progress dots
```

## Premium touches over the base SOP

- Cool ink base (`#0a0c12`) with a refined amber/gold accent — prestige tone
  that reads cleanly against both the slate blueprints and the warm interiors
- Cinematic radial vignette + subtle film-grain overlay
- Scroll-progress bar across the top of the pinned stage
- Poster-backed intro hero and a closing call-to-action outro

## Verify (optional)

With the dev server running, capture screenshots of every beat:

```bash
node .tmp-verify.mjs   # writes .tmp-shots/*.png (both gitignored)
```

## Deploy

Vercel preset (`vercel.json`): framework `vite`, build `npm run build`,
output `dist`.
