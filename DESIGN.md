# Fusion Korea — Design Contract

**Register:** brand landing page. Warm, quiet, human, intimate, hopeful — premium but not luxurious. Christian-adjacent warmth without church-event or clinical-counseling aesthetics.

## 1. Concept

Romance is expressed through **restraint**: warm paper light, rosewood ink, editorial Korean typography, and a recurring **paired-circle motif** (two overlapping circles that meet without ever forming a heart). No stock photography, no heart icons, no wedding clichés, no countdown urgency, no SaaS gradients, and no dark/gold resemblance to the Awaken benchmark.

## 2. Color

Warm ivory canvas, rosewood ink and actions, clay accents, soft-dusk warmth. Full values live in `DESIGN-TOKENS.json` and as CSS custom properties in `app/globals.css` (`--ivory-*`, `--rosewood-*`, `--clay-*`, `--dusk-*`, `--ink-*`, `--hairline*`).

Rules:

- Ivory `#fbf7ef` is the only page canvas. Tinted sections use translucent ivory gradients so the paper grain (inline SVG turbulence, no external assets) shows through.
- Rosewood `#6f4a3e` is the single action color. Clay `#b26e4b` is reserved for eyebrows, numerals, and focus outlines.
- Hairlines (`rgba(111,74,62,.16/.32`) replace heavy borders and shadows. Shadows are warm-tinted and diffuse.

## 3. Typography

- **Display (headings):** `"Noto Serif KR", "Nanum Myeongjo", "Song Myung", Baskerville, Georgia, serif` — editorial serif voice.
- **Body:** Pretendard-like Korean-first stack: `"Pretendard Variable", Pretendard, "Noto Sans KR", -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Malgun Gothic", system-ui, sans-serif`.
- Korean line-breaking: `word-break: keep-all` on body, `overflow-wrap: break-word`, line-height `1.75` body / `1.35–1.6` headings. Never let a line dangle with a single syllable.
- Fluid scale via `clamp()` (`--step--1 … --step-4`); eyebrows use wide letter-spacing (`0.22em`) for an airy label rhythm.

## 4. Texture & Motif

- **Paper grain:** fixed `body::before` layer — three warm radial washes (dusk top-right, clay left, dusk bottom) over an inline `feTurbulence` SVG noise tile at 5% opacity. Tactile, not noisy.
- **Paired-circle motif:** two overlapping circles (rosewood + clay strokes, translucent dusk/clay fills) in the hero, a miniature hairline pair on each card heading, and again in the closing section. They stand for the couple; they must never merge into a heart.

## 5. Layout & Rhythm

- Mobile-first single column; content column `min(68rem, 100% - 2.5rem)`.
- Sections breathe at `--space-2xl` (5rem) vertical padding; section eyebrows → serif titles → quiet body copy, one visual thought per section.
- Recognition lines are chat-like bubbles alternating corners; the three-day journey is a vertical timeline with a hairline spine; outcomes are a numbered 01–06 grid; stories swipe horizontally on mobile (scroll-snap) and become a 2×2 grid at ≥60rem.

## 6. Interaction

- Buttons are pill-shaped; primary = solid rosewood, secondary = hairline ghost. Focus is always visible: `2.5px` clay outline with offset (inset on FAQ triggers).
- FAQ uses native `<button aria-expanded>` + `region` panels toggled with the `hidden` attribute — full keyboard semantics.
- The details-finalizing panel is a native `<dialog>` (`showModal()`), so focus trapping, Esc, and focus restoration come from the platform.
- `prefers-reduced-motion` disables smooth scrolling and transitions.

## 7. Mobile Conversion Surface

- Hero CTA sits above the fold on small phones (compact hero, no forced 100vh).
- A sticky bottom bar (mobile < 820px only) keeps “배우자에게 보내기” persistently available, with safe-area padding; its share feedback renders as a toast anchored above the bar.
- `body` gains bottom padding on mobile so the bar never covers content.

## 8. Anti-patterns (do not introduce)

Dark/gold palette · countdown timers · heart icons · stock couple photos · church branding · counseling-clinic styling · SaaS gradients and card grids · fabricated dates, fees, locations, or contacts. Anything unconfirmed is disclosed honestly (“확정 후 안내”) in the dialog and FAQ.
