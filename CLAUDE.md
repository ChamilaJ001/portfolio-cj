# Chamila Jayasinghe — portfolio: project rules for Claude Code

A one-page personal portfolio for **Chamila Jayasinghe, software engineer** (Sri Lanka, founder of Altrio Labs).
It lists 12 projects in one filterable grid. **There are no project detail pages:** every card links straight to the live product in a new tab.
It is **front-end only**: no backend, no CMS, no database. All content lives in `src/content/site.ts`.

## Read these first
- `DESIGN.md` — the look: colours, type, components, motion. Follow it exactly. Dark, clean, modern, and it must not look AI-generated or like a template.
- `PAGE.md` — the page, section by section, with behaviour.
- `design-system/globals.css` — Tailwind v4 theme. Copy to `src/index.css`.
- `design-system/motion.ts` — animation presets. Copy to `src/lib/motion.ts`.
- `content/site.ts` — every word, link and project. Copy to `src/content/site.ts`.
- `public/projects/*.jpg` — project screenshots. `npm run images` (runs before every build) makes the `-720.webp` / `-1440.webp` copies the cards use via `srcset`.
- `reference/Main.dc.html` — the approved design as HTML. Open it in a browser (it loads `reference/pf2.css` and `reference/images/`) and match its layout, spacing and copy. Rebuild it with Tailwind and React; don't paste the HTML.

## Stack
- **React 19 + Vite + TypeScript (strict)**
- **Tailwind CSS v4** via `@tailwindcss/vite`
- **motion** (`motion/react`) for entrance, scroll and layout animations
- **lenis** for smooth scrolling (anchor links scroll smoothly to sections)
- **lucide-react** icons (stroke 1.8, 14–20 px)
- Fonts: Geist and Geist Mono from Google Fonts (preconnect + stylesheet `<link>` in `index.html`, not an `@import`, so they load in parallel)
- No UI kit, no router (one page with anchor sections). Small hand-written components.

## Folder structure
```
src/
  main.tsx, App.tsx          App wraps everything in <MotionConfig reducedMotion="user"> and <SmoothScroll>
  index.css                  from design-system/globals.css
  content/site.ts            all copy and data
  lib/motion.ts              animation presets
  lib/useCopy.ts             copy-to-clipboard hook with a 1.8 s "Copied" state
  components/layout/         Nav, MobileMenu, Footer, SmoothScroll
  components/ui/             Button, Pill, StatusDot, Tag, FilterTab, IconTile, SplitHeadline, Marquee
  components/projects/       ProjectGrid, ProjectCard, ProjectCover (image | web skeleton | phone skeleton)
  sections/                  Hero, ToolStrip, Projects, About, Experience, Contact
public/projects/             screenshots
```

## Rules
- Content only from `content/site.ts`. To add a project, a person should only need to add an object there (and a screenshot).
- Theme tokens only (`bg-s1`, `text-tx-2`, `border-line`, `text-accent`…). The only hex values allowed in components are each project's `coverBg` and `accent`, which come from content.
- **Cards link out:** a project with a `url` renders as `<a href target="_blank" rel="noopener noreferrer">` with an `aria-label` like "Conduit, opens altriolabs.com in a new tab". A project with `url: null` renders as an `<article>` (not clickable) with "Live demo · Coming soon" in its footer. Keep hover visuals on both.
- Filters are local state; the selected filter is mirrored to the URL hash query (`#projects?f=ai`) so it can be shared. Use motion `layout` + `AnimatePresence` so cards re-flow smoothly.
- Images: `loading="lazy"`, `decoding="async"`, explicit `width`/`height` (1440×900) to avoid layout shift, `object-position: top left`.
- Accessible: one `h1`, landmarks (`header`, `main`, `footer`, `nav`), filter tabs as `role="tablist"` / `role="tab"` / `aria-selected`, visible focus rings (2px coral), contrast ≥ 4.5:1, `aria-live="polite"` on the copy-email button.
- Motion respects `prefers-reduced-motion` (MotionConfig + the CSS rule in `index.css`). Animate only transform, opacity and clip-path.
- Responsive: perfect at 1440, 1024, 768 and 390. Grid is 2 columns ≥ 768 px, 1 column below. Nav links collapse into a menu button below 768 px.
- SEO: title, meta description, canonical, Open Graph, Twitter tags and `Person` JSON-LD are generated into `index.html` from `seo`/`profile` in `site.ts` by the `seoTags()` plugin in `vite.config.ts` (which also writes `robots.txt` and `sitemap.xml`); `public/og.jpg` (1200×630, source in `design-system/og-card.html`).
- After each step run `npm run build` and `npm run lint` and fix every error. No `any`.
