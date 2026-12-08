// All portfolio content. Copy to src/content/site.ts.
// Edit this file to update the site: no copy lives inside components.
// Anything in [brackets] or marked TODO is a placeholder to replace before going live.

export type Category = "dash" | "web" | "ai" | "mobile" | "product";

export type CoverKind =
  | { kind: "image"; src: string; alt: string } // real screenshot in /public/projects
  | { kind: "web"; accent: string } // drawn browser placeholder until a screenshot exists
  | { kind: "app"; accent: string }; // drawn phone placeholder until a screenshot exists

export type Project = {
  slug: string;
  name: string;
  year: string;
  description: string;
  tags: string[];
  categories: Category[];
  /** Dark tint behind the cover image */
  coverBg: string;
  cover: CoverKind;
  /** Live product URL. null = not deployed yet: card shows "Live demo" and is not clickable */
  url: string | null;
  /** Text shown in the card footer; defaults to the URL's host */
  linkText?: string;
  /** Card call to action; defaults to "Visit site" */
  cta?: string;
};

export const profile = {
  name: "Chamila Jayasinghe",
  initials: "CJ",
  title: "Software engineer",
  company: { name: "Altrio Labs", url: "https://altriolabs.com", role: "Founder" },
  location: "Sri Lanka",
  timezone: "GMT+5:30",
  email: "hello@chamila.dev", // TODO: your real email
  available: true,
  availabilityNote: "Taking projects from January 2027",
  links: {
    github: "https://github.com/", // TODO: your profile
    linkedin: "https://www.linkedin.com/", // TODO: your profile
    cv: "/cv.pdf", // TODO: put your CV at public/cv.pdf
  },
  photo: null as string | null, // TODO: e.g. "/me.jpg" in public/
};

export const hero = {
  pills: ["Available for new projects", "Based in Sri Lanka · GMT+5:30"],
  headline: ["Software engineer", "building web apps,", "dashboards and AI features."], // last line is muted
  intro:
    "I’m Chamila. I build products end to end, from the first screen to working code: web apps, dashboards, websites, mobile apps and AI features.",
  primaryCta: { label: "View projects", href: "#projects" },
  secondaryCta: { label: "Get in touch", href: "#contact" },
};

export const toolsLabel = "Tools I use";

export const tools = [
  "React", "TypeScript", "Vite", "Next.js", "Tailwind CSS", "shadcn/ui", "Node.js", "Express",
  "Python", "LangChain", "LangGraph", "OpenAI API", "Capacitor", "React Native", "Expo", "Framer Motion",
];

export const filters: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "All" },
  { id: "dash", label: "Dashboards" },
  { id: "web", label: "Websites" },
  { id: "ai", label: "AI" },
  { id: "mobile", label: "Mobile" },
  { id: "product", label: "My products" },
];

export const projectsSection = {
  eyebrow: "Work",
  title: "Projects",
  filterLabel: "Filter projects",
  /** Cards per page; pagination appears only when a filter has more than this */
  perPage: 6,
  /** Read out by screen readers when the filter or page changes */
  shown: (n: number, page: number, pages: number) =>
    `${n} ${n === 1 ? "project" : "projects"}${pages > 1 ? `, page ${page} of ${pages}` : " shown"}`,
  pagination: {
    label: "Project pages",
    previous: "Previous",
    next: "Next",
    page: (n: number) => `Page ${n}`,
  },
  /** Card link label for screen readers */
  opensLabel: (name: string, where: string) => `${name}, opens ${where} in a new tab`,
  comingSoonSeparator: " · ",
};

export const projects: Project[] = [
  {
    slug: "conduit", name: "Conduit", year: "2026",
    description: "Order management system for a brand selling on five channels, with an AI assistant that flags stockouts, fraud and late parcels.",
    tags: ["Dashboard", "AI assistant", "14 screens"], categories: ["dash", "ai"],
    coverBg: "#2a1a10", cover: { kind: "image", src: "/projects/conduit.jpg", alt: "Conduit order management overview" },
    url: null, // TODO: live demo URL
  },
  {
    slug: "keel", name: "Keel", year: "2026",
    description: "A calm CRM for small sales teams: pipeline, inbox, meetings and a morning brief that spots deals going quiet.",
    tags: ["Dashboard", "CRM", "Light + dark"], categories: ["dash", "ai"],
    coverBg: "#1c1a30", cover: { kind: "image", src: "/projects/keel.jpg", alt: "Keel CRM home in dark mode" },
    url: null, // TODO
  },
  {
    slug: "laurel-vale", name: "Laurel & Vale", year: "2026",
    description: "Premium real estate website for an Australian agency, with listings, advanced filters and map search.",
    tags: ["Website", "Real estate", "Animated"], categories: ["web"],
    coverBg: "#13241a", cover: { kind: "image", src: "/projects/laurel-vale.jpg", alt: "Laurel and Vale real estate home page" },
    url: null, // TODO
  },
  {
    slug: "tessera", name: "Tessera", year: "2026",
    description: "Finance operations run by five AI agents, with a person approving every decision that moves money.",
    tags: ["Dashboard", "AI agents", "Redesign"], categories: ["dash", "ai"],
    coverBg: "#1b2114", cover: { kind: "image", src: "/projects/tessera.jpg", alt: "Tessera finance overview in dark mode" },
    url: null, // TODO
  },
  {
    slug: "heyday", name: "Heyday", year: "2026",
    description: "A bold, colourful website for an events studio, with case studies, services and an enquiry flow.",
    tags: ["Website", "Events", "Mobile"], categories: ["web"],
    coverBg: "#151b38", cover: { kind: "image", src: "/projects/heyday.jpg", alt: "Heyday events studio home page" },
    url: null, // TODO
  },
  {
    slug: "driftwatch", name: "Driftwatch", year: "2026",
    description: "Shipment disruption management for freight teams: incidents, hub health and a live network map.",
    tags: ["Dashboard", "Logistics", "Redesign"], categories: ["dash"],
    coverBg: "#10202f", cover: { kind: "image", src: "/projects/driftwatch.jpg", alt: "Driftwatch disruption dashboard" },
    url: null, // TODO
  },
  {
    slug: "altrio-erp", name: "Altrio Labs ERP", year: "2026",
    description: "The first product of my software company, Altrio Labs.",
    tags: ["My product", "ERP"], categories: ["product"],
    coverBg: "#1d1d21", cover: { kind: "web", accent: "#3f3f46" },
    url: "https://altriolabs.com",
  },
  {
    slug: "altriolabs-site", name: "altriolabs.com", year: "2026",
    description: "Website for Altrio Labs, built with Next.js and shadcn/ui.",
    tags: ["Website", "Next.js"], categories: ["web", "product"],
    coverBg: "#06214d", cover: { kind: "web", accent: "#0166f8" },
    url: "https://altriolabs.com",
  },
  {
    slug: "stratapages", name: "StrataPages", year: "2026",
    description: "Redesign of an Australian directory that connects strata managers with trades.",
    tags: ["Website", "Redesign"], categories: ["web"],
    coverBg: "#121d4a", cover: { kind: "web", accent: "#3b5fe8" },
    url: "https://stratapages.com.au",
  },
  {
    slug: "sweat-stacks", name: "Sweat Stacks", year: "2026",
    description: "My Android app on Google Play, built from React code with Capacitor.",
    tags: ["Android", "Capacitor"], categories: ["mobile", "product"],
    coverBg: "#242c0b", cover: { kind: "app", accent: "#d7f45a" },
    url: "https://play.google.com/store", // TODO: your app's Play Store link
    linkText: "Google Play", cta: "Get the app",
  },
  {
    slug: "me-and-marp", name: "Me and Marp", year: "2026",
    description: "Client prototype for an AI-assisted speech therapy platform, moving to React Native.",
    tags: ["Client work", "AI", "Expo"], categories: ["mobile", "ai"],
    coverBg: "#2e1b15", cover: { kind: "app", accent: "#f2a184" },
    url: null, // TODO
  },
  {
    slug: "tint-studio", name: "TINT Studio", year: "2026",
    description: "Clothing store where you upload a photo and AI tries the outfit on you, with a 360° view.",
    tags: ["E-commerce", "AI try-on"], categories: ["web", "ai"],
    coverBg: "#14184a", cover: { kind: "web", accent: "#5b66ff" },
    url: null, // TODO
  },
];

export const about = {
  eyebrow: "About",
  title: "A bit about me",
  skillsTitle: "What I do",
  cvLabel: "Download CV",
  githubLabel: "GitHub",
  role: "Software engineer · Founder, Altrio Labs",
  lead: "I build web apps, dashboards and mobile apps, from the first screen to the working product.",
  body:
    "This year I started Altrio Labs, a small software company whose first product is an ERP. I’m now going deeper into AI engineering with Python, LangChain and LangGraph, building assistants that live inside a product, explain themselves and ask before they act.",
  // icon: "layout" | "server" | "sparkles" | "smartphone"
  skills: [
    { icon: "layout", title: "Web apps", detail: "React, TypeScript, Next.js, Vite" },
    { icon: "server", title: "Back-end", detail: "Node.js, Express, REST APIs" },
    { icon: "sparkles", title: "AI features", detail: "Python, LangChain, LangGraph, OpenAI API", accent: true },
    { icon: "smartphone", title: "Mobile apps", detail: "Capacitor, React Native, Expo" },
  ],
};

export const contact = {
  headline: "Have a project in mind?",
  headlineMuted: "Let’s build it.",
  body: "A web app, a dashboard, a mobile app or an AI feature for a product you already have. Tell me what you’re working on.",
  copyLabel: "Copy email",
  copiedLabel: "Copied",
  linkedinLabel: "LinkedIn",
};

/** Search and social previews (index.html head tags are generated from this by vite.config.ts) */
export const seo = {
  siteUrl: "https://chamila.dev", // TODO: your real domain, no trailing slash
  title: `${profile.name} — ${profile.title}`,
  description: hero.intro,
  ogImage: "/og.jpg", // 1200×630 in public/
  ogImageAlt: `${profile.name}, ${profile.title.toLowerCase()}`,
  locale: "en_GB",
};

/** Header and footer */
export const nav = {
  // id = the section id the link scrolls to and is highlighted for ("top" = page top)
  links: [
    { id: "top", label: "Home", href: "#top" },
    { id: "projects", label: "Projects", href: "#projects" },
    { id: "about", label: "About", href: "#about" },
    { id: "contact", label: "Contact", href: "#contact" },
  ],
  cta: { label: "Let’s talk", href: "#contact" },
  menuLabel: "Menu",
};

export const footer = {
  links: [
    { label: "GitHub", href: profile.links.github },
    { label: "LinkedIn", href: profile.links.linkedin },
    { label: profile.company.name, href: profile.company.url },
    { label: "Email", href: `mailto:${profile.email}` },
  ],
  copyright: `© 2026 ${profile.name} · ${profile.location}`,
  credit: "Designed and built with React + Vite",
};

/** Helpers */
export const hostOf = (url: string) => new URL(url).host.replace(/^www\./, "");
export const linkLabel = (p: Project) => p.linkText ?? (p.url ? hostOf(p.url) : "Live demo");
export const ctaLabel = (p: Project) => p.cta ?? (p.url ? "Visit site" : "Coming soon");
export const countFor = (id: "all" | Category) =>
  id === "all" ? projects.length : projects.filter((p) => p.categories.includes(id)).length;
