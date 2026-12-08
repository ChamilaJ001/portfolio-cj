# The page (one route: `/`)

Sections in order. All copy comes from `content/site.ts`; the reference is `reference/Main.dc.html`.

## 1. Nav
Logo · link pill (Home, Projects → #projects, About → #about, Contact → #contact) · "Let’s talk" button (→ #contact). Sticky at the top with a `bg/80` backdrop blur once the page scrolls past 24px. Below 768px: logo + menu button opening a full-screen menu.

## 2. Hero
- Pills: "Available for new projects" (green dot, hidden if `profile.available` is false) and "Based in Sri Lanka · GMT+5:30" (hidden on mobile).
- H1 in three lines from `hero.headline`; the third line is muted.
- Row: intro paragraph (max 560px) on the left; buttons "View projects ↓" (→ #projects) and "Get in touch" (→ #contact) on the right. Stacks on mobile.

## 3. Tool strip
Full-width band with top and bottom borders. The `tools` list in mono `tx-3` with a small ✦ divider, duplicated and scrolling as a marquee. `aria-label="Tools I use"`.

## 4. Projects (`#projects`)
- Header: eyebrow "Work", H2 "Projects (n)" where n is the number shown for the active filter; filter tabs on the right with counts from `countFor()`.
- Grid of `ProjectCard`s, 2 columns, 24px gap. Filtering animates (layout + stagger).
- Card behaviour as in CLAUDE.md: with `url` → opens in a new tab; without → not clickable, footer reads "Live demo · Coming soon".

## 5. About (`#about`)
Two columns (7/5):
- Left box: 64px avatar (photo if `profile.photo`, else dashed circle with initials) + name + role; lead in `tx`; body in `tx-2`; buttons "Download CV" and "GitHub".
- Right box: eyebrow "What I do" and four rows of icon tile + title + detail from `about.skills`.

## 5b. Experience (`#experience`)
Eyebrow "Experience", H2 "Where I’ve worked". One box listing `experience.jobs` newest first, rows split by 1px lines: dates (mono) and location on the left (200px column ≥ 768 px, stacked above below it); role (20px/600), company (linked with ↗ when `companyUrl` is set), optional summary and tags on the right. Not in the nav, which highlights no link while this section is in view.

## 6. Contact (`#contact`)
One large box (64px × 56px padding): availability pill, display headline in two lines (second muted), body, then buttons: primary mailto with the email, "Copy email" (copies, then shows "Copied" with a check), "LinkedIn". Huge faint "CJ" letters in `s2` sit in the bottom-right corner (decorative, hidden on mobile).

## 7. Footer
Top border. Logo on the left; GitHub, LinkedIn, Altrio Labs, Email links on the right. Below: "© 2026 Chamila Jayasinghe · Sri Lanka" and "Designed and built with React + Vite" in mono `tx-3`.
