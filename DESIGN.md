# Design

**Feel:** dark, quiet and modern. The projects are the colour; everything else stays near-black and off-white so the screenshots carry the page.
**Avoid:** purple/blue gradient washes, glows, glassmorphism, emoji, sparkle icons everywhere, "bento" grids, fake stats, stock illustrations. These make a site look AI-generated.

## Colour (tokens in `globals.css`)
| Token | Hex | Use |
|---|---|---|
| bg | #0b0b0c | Page |
| s1 | #131315 | Cards, boxes, nav pill, secondary buttons |
| s2 | #1a1a1d | Tags, inputs, hover fill |
| s3 | #222226 | Icon tiles, active nav item |
| line / line-2 | #26262b / #34343a | Borders / hover borders |
| tx / tx-2 / tx-3 | #f4f4f5 / #b4b4bb / #8b8b94 | Text / secondary / labels |
| accent | #ff6b4a | Primary-button hover, focus ring, AI icon tile. Use sparingly |
| ok | #4ade80 | Availability dot only |

Each project has its own dark `coverBg` (behind its screenshot) and, for placeholder covers, an `accent`.

## Type
- **Geist** for everything; **Geist Mono** for small labels (section eyebrows, years, link hosts, footer).
- Display: clamp(44px, 6.4vw, 84px), weight 600, tracking −0.045em, line-height 1. Third headline line in `tx-3`.
- H2 32–48px/600/−0.035em · H3 22px/600/−0.02em · Lead 19px `tx-2` · Body 16px · Small 14px · Label 12.5px mono `tx-3`.

## Layout
- Max width 1240px, 32px side padding (20px on mobile). Sections 96–100px apart.
- Radius: cards and boxes 22px, buttons/pills/tabs/tags fully round, screenshots 10px top corners.

## Components
- **Nav** (72px): logo (30px white rounded-square with "CJ" + name) · centred pill group of links (Home, Projects, About, Contact) on `s1` with a 1px border; active link `s3` · primary "Let’s talk →" button.
- **Button**: height 46 (sm 38), pill. Primary = white bg, black text, hover coral bg with near-black text (#140a07). Secondary = `s1` bg, `line-2` border, hover `s2`. Arrow icons nudge 3px right on hover.
- **Pill**: 32px, `s1`, border, 13.5px `tx-2`. Status pill has the green dot with a soft repeating ping ring.
- **Filter tab**: 38px pill with label + count (12px, 55% opacity). Active = white bg, black text.
- **Tag**: 26px pill, `s2`, border, 12.5px `tx-2`.
- **Project card**: `s1`, border, radius 22, overflow hidden.
  - Cover: aspect 16/11, `coverBg`, padding 9% sides and top, screenshot pinned to the bottom with 10px top radius and `shadow-shot`.
  - "Visit site ↗" chip appears top-right on hover (fade + slide down).
  - Body (24px padding): name (H3) + year (mono, right); description `tx-2`; tags; footer row above a 1px line: globe icon + host in mono `tx-2` on the left, "Visit site ↗" on the right.
  - **Placeholder covers** (no screenshot yet): `web` = white browser card with grey skeleton bars, the project name in 22px bold black and blocks in the project accent; `app` = black phone frame (34% wide) with an accent-coloured screen and skeleton rows. Exact markup is in `reference/Main.dc.html`.
- **Box**: `s1`, border, radius 22 (About and Contact).
- **Icon tile**: 36px, radius 10, `s3` (AI tile uses `accent-soft` bg + `accent` icon).

## Motion (presets in `motion.ts`)
| Where | What | Timing |
|---|---|---|
| Hero pills | fade in | 0.9s |
| Headline | each line rises from an overflow mask | 1s, 80ms apart |
| Intro + buttons | fade up 22px | delays 0.42s / 0.56s |
| Tool strip | infinite marquee, pauses on hover | 40s loop |
| Section headings | fade up on scroll (once) | 0.9s |
| Project cards | fade up, staggered 50ms; re-run on filter change; `layout` re-flow | 0.9s |
| Card hover | card lifts 4px, border brightens; screenshot scales 1.04 and lifts; "Visit site" chip appears | 0.5s / 0.8s |
| Links | underline grows from the left | 0.45s |
| Status dot | soft ping ring | 2.4s loop |
| Copy email | icon swaps to a check and label to "Copied" for 1.8s | — |
All easing `cubic-bezier(.2,.8,.2,1)`. Everything is off with reduced motion.
