# Portfolio: prompts for Claude Code

## Before you start
1. Unzip this pack into `E:\work\PORTFOLIO-PROJECTS\`, then rename the folder from `chamila-portfolio` to `portfolio` (or any name you like).
2. Make sure `CLAUDE.md` sits directly inside that folder, not one folder deeper.
3. Open a terminal there and run `claude`. Claude Code reads `CLAUDE.md` automatically.
4. Paste the prompts **one at a time**, in order. After each one, check it in the browser (`npm run dev`, usually http://localhost:5173) before pasting the next.
5. Don't rename `design-system`, `content`, `public` or `reference`; the prompts look for them by name.

Tip: use plan mode (Shift+Tab twice) for prompt 1, approve the plan, then let it run. Run `/clear` between prompts if the session gets long.

---

## Prompt 1: Project setup
```
Read CLAUDE.md, DESIGN.md and PAGE.md first.

Set up a React + Vite + TypeScript project in this folder (keep the existing docs and folders):
- npm create vite@latest with the react-ts template, in the current folder.
- Install tailwindcss and @tailwindcss/vite (Tailwind v4), motion, lenis and lucide-react. Set up the "@/" path alias for src in vite.config.ts and tsconfig.
- Replace src/index.css with design-system/globals.css.
- Copy design-system/motion.ts to src/lib/motion.ts and content/site.ts to src/content/site.ts.
- Copy public/projects/*.jpg into the Vite public/projects folder (keep the names).
- Remove the Vite starter content. App.tsx renders <MotionConfig reducedMotion="user"> around an empty <main>.
- index.html: lang="en", title "Chamila Jayasinghe — Software engineer", a meta description from hero.intro, theme-color #0b0b0c.

Run npm run build and npm run lint, fix every error, and show me the folder tree.
```

## Prompt 2: UI components
```
Build the small components from DESIGN.md in src/components/ui:
Button (primary / secondary, sizes md 46 and sm 38, optional icon left or arrow right that nudges on hover; renders <a> when given href), Pill, StatusDot (green with the soft ping ring), Tag, FilterTab (label + count, active state, role="tab"), IconTile (default and accent), SplitHeadline (each line in an overflow-hidden mask, rises with lineRise from lib/motion.ts; last line can be muted), Marquee (duplicates its children and loops with the CSS marquee animation, pauses on hover).
Add src/lib/useCopy.ts (navigator.clipboard with a 1.8 s copied state).

Use theme tokens only. Show every component on a temporary /?kit view (render it when location.search includes "kit") so I can check them. Build and lint.
```

## Prompt 3: Layout — nav, smooth scroll, footer
```
Open reference/Nav.dc.html and reference/Footer.dc.html in the browser and match them.
- SmoothScroll: Lenis set up once in App; anchor links (#projects, #about, #contact) scroll smoothly with an offset for the sticky nav.
- Nav per PAGE.md section 1: sticky, transparent at the top, bg/80 + backdrop blur after 24px of scroll. The link pill highlights the section in view (IntersectionObserver). Below 768px a menu button opens a full-screen menu (motion fade/slide, focus trapped, Esc closes).
- Footer per PAGE.md section 7.
Build and lint.
```

## Prompt 4: Hero and tool strip
```
Open reference/Main.dc.html and build PAGE.md sections 2 and 3 exactly:
- Hero with the pills, the three-line SplitHeadline (third line muted), the intro and the two buttons, with the entrance timings from DESIGN.md (pills fade, lines rise 80 ms apart, intro then buttons fade up).
- Tool strip as a full-width Marquee with mono labels and ✦ dividers.
Check 1440, 1024, 768 and 390 widths. Build and lint.
```

## Prompt 5: Projects grid
```
Build PAGE.md section 4 from content/site.ts:
- ProjectCover: image cover (screenshot on coverBg, 9% padding, pinned bottom, 10px top radius, shadow-shot), "web" placeholder (white browser card with skeleton bars, the project name and accent blocks) and "app" placeholder (black phone with accent screen). Match the placeholder markup in reference/Main.dc.html.
- ProjectCard per DESIGN.md: hover lifts the card 4px and brightens the border, scales the screenshot to 1.04, and shows the "Visit site ↗" chip. Footer row with globe + host (linkLabel) and ctaLabel.
- Projects with a url are <a target="_blank" rel="noopener noreferrer"> with an aria-label that says it opens in a new tab. Projects with url null are a non-clickable <article> with "Live demo · Coming soon".
- Filter tabs with counts (countFor). The H2 count follows the filter. Mirror the filter in the hash (#projects?f=ai) and read it on load.
- Grid: 2 columns ≥ 768px, 1 below, 24px gap. Use motion layout + AnimatePresence so cards re-flow and fade when the filter changes, staggered 50 ms; first appearance on scroll with whileInView (once).
Build and lint.
```

## Prompt 6: About, contact and SEO
```
Build PAGE.md sections 5 and 6 from content/site.ts:
- About: two boxes (7/5 columns, stacked on mobile). Avatar shows profile.photo if set, else a dashed circle with initials. Buttons "Download CV" (profile.links.cv) and "GitHub". Skill rows with IconTile (lucide icons: LayoutTemplate, Server, Sparkles with the accent tile, Smartphone).
- Contact box with the availability pill, two-line headline (second muted), body, mailto button with the email, Copy email button (useCopy, check icon + "Copied", aria-live="polite") and LinkedIn. Decorative "CJ" letters in the corner, aria-hidden, hidden on mobile.
- Section headings fade up on scroll.
- SEO in index.html: description, Open Graph and Twitter tags (title, description, image /og.jpg), canonical URL placeholder, and Person JSON-LD (name, jobTitle "Software engineer", url, sameAs GitHub and LinkedIn from content). Create a simple 1200×630 public/og.jpg placeholder note in the README if you can't generate an image.
Build and lint.
```

## Prompt 7: QA and polish
```
Do a full pass against PAGE.md, DESIGN.md and reference/Main.dc.html:
- Check 1440, 1024, 768 and 390 widths; fix overflow, wrapping and spacing.
- Keyboard: tab through the whole page; focus rings visible; menu traps focus; filter tabs work with arrow keys.
- Turn on "reduce motion" in the OS and confirm nothing moves but everything is visible.
- Lighthouse: aim for 95+ on performance, accessibility, best practices and SEO. Images have width/height, lazy loading below the fold, and the hero headline is not delayed for screen readers.
- No hex values in components except coverBg/accent from content. No any. Remove the kit view.
- npm run build and npm run lint with zero warnings. Give me a short list of what you changed.
```

## Optional prompt 8: Deploy to Vercel
```
Prepare for Vercel: confirm the Vite build output, add a vercel.json only if needed, and give me the exact steps to deploy from GitHub and add a custom domain.
```

---

## Updating the site later
- **Add or edit a project:** edit `src/content/site.ts`. Put its screenshot in `public/projects/` (1440×900 JPG works best) and set `cover: { kind: "image", src: "/projects/name.jpg", alt: "…" }`.
- **Add a live link:** set the project's `url`. The card becomes clickable automatically.

## Before going live, replace these placeholders in `content/site.ts`
- `profile.email` (currently hello@chamila.dev)
- `profile.links.github` and `profile.links.linkedin` (your profile URLs)
- `profile.links.cv` (put your CV at `public/cv.pdf`) and `profile.photo` (for example `public/me.jpg`)
- Live `url`s for Conduit, Keel, Laurel & Vale, Tessera, Heyday, Driftwatch, Me and Marp and TINT Studio
- The Sweat Stacks Play Store link
