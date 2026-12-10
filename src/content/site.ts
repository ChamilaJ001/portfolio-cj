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
  company: {
    name: "Altrio Labs",
    url: "https://altriolabs.com",
    role: "Founder",
  },
  location: "Sri Lanka",
  timezone: "GMT+5:30",
  email: "official.chamilaj@gmail.com",
  available: true,
  availabilityNote: "Available for new projects",
  links: {
    github: "https://github.com/ChamilaJ001",
    linkedin: "https://www.linkedin.com/in/chamila-jayasinghe/",
    cv: "/cv.pdf",
  },
  photo: "/me.jpeg",
};

export const hero = {
  pills: ["Available for new projects", "Based in Sri Lanka · GMT+5:30"],
  headline: [
    "Software engineer",
    "building web apps,",
    "dashboards and AI features.",
  ], // last line is muted
  intro:
    "I’m Chamila. I build products end to end, from the first screen to working code: web apps, dashboards, websites, mobile apps and AI features.",
  primaryCta: { label: "View projects", href: "#projects" },
  secondaryCta: { label: "Get in touch", href: "#contact" },
};

export const toolsLabel = "Tools I use";

export const tools = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "shadcn/ui",
  "Node.js",
  "Express",
  "Python",
  "LangChain",
  "LangGraph",
  "Wordpress",
  "React Native",
  "Expo",
  "Framer Motion",
];

export const filters: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "All" },
  { id: "dash", label: "Dashboards" },
  { id: "web", label: "Websites" },
  { id: "ai", label: "AI" },
  { id: "mobile", label: "Mobile" },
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
  opensLabel: (name: string, where: string) =>
    `${name}, opens ${where} in a new tab`,
  comingSoonSeparator: " · ",
};

export const projects: Project[] = [
  {
    slug: "keel",
    name: "Keel",
    year: "2026",
    description:
      "A calm CRM for small sales teams: pipeline, inbox, meetings and a morning brief that spots deals going quiet.",
    tags: ["Dashboard", "CRM", "Light + dark"],
    categories: ["dash", "ai"],
    coverBg: "#1c1a30",
    cover: {
      kind: "image",
      src: "/projects/keel.jpg",
      alt: "Keel CRM home in dark mode",
    },
    url: "https://keel-crm.netlify.app",
  },
  {
    slug: "talmira",
    name: "Talmira",
    year: "2026",
    description:
      "5 Start hotel website for a luxury resort in Sri Lanka, with booking and a virtual tour.",
    tags: ["Website"],
    categories: ["web"],
    coverBg: "#2a1a10",
    cover: {
      kind: "image",
      src: "/projects/talmira.png",
      alt: "Talmira hotel website home page",
    },
    url: "https://talmira.netlify.app/",
  },
  {
    slug: "heyday",
    name: "Heyday",
    year: "2026",
    description:
      "A bold, colourful website for an events studio, with case studies, services and an enquiry flow.",
    tags: ["Website", "Events", "Mobile"],
    categories: ["web"],
    coverBg: "#151b38",
    cover: {
      kind: "image",
      src: "/projects/heyday.jpg",
      alt: "Heyday events studio home page",
    },
    url: "https://heyday-events.netlify.app/",
  },
  {
    slug: "altrio-lms",
    name: "Altrio LMS",
    year: "2026",
    description:
      "A modern learning management system for a training company, with courses, quizzes and a dashboard.",
    tags: ["Dashboard"],
    categories: ["dash"],
    coverBg: "#1b2114",
    cover: {
      kind: "image",
      src: "/projects/altrio-lms.jpg",
      alt: "Altrio LMS dashboard in dark mode",
    },
    url: "https://altrio-lms.netlify.app",
  },
  {
    slug: "tessera",
    name: "Tessera",
    year: "2026",
    description:
      "Finance operations run by five AI agents, with a person approving every decision that moves money.",
    tags: ["Dashboard", "AI agents"],
    categories: ["dash", "ai"],
    coverBg: "#1b2114",
    cover: {
      kind: "image",
      src: "/projects/tessera.jpg",
      alt: "Tessera finance overview in dark mode",
    },
    url: "https://tessera-agents.netlify.app",
  },
  {
    slug: "laurel-vale",
    name: "Laurel & Vale",
    year: "2026",
    description:
      "Premium real estate website for an Australian agency, with listings, advanced filters and map search.",
    tags: ["Website", "Real estate"],
    categories: ["web"],
    coverBg: "#13241a",
    cover: {
      kind: "image",
      src: "/projects/laurel-vale.png",
      alt: "Laurel and Vale real estate home page",
    },
    url: "https://laurel-vale.netlify.app/",
  },
  {
    slug: "conduit",
    name: "Conduit",
    year: "2026",
    description:
      "Order management system for a brand selling on five channels, with an AI assistant that flags stockouts, fraud and late parcels.",
    tags: ["Dashboard", "AI assistant"],
    categories: ["dash", "ai"],
    coverBg: "#2a1a10",
    cover: {
      kind: "image",
      src: "/projects/conduit.jpg",
      alt: "Conduit order management overview",
    },
    url: "https://conduit-oms.netlify.app",
  },
  {
    slug: "lumio-learning",
    name: "Lumio Learning",
    year: "2026",
    description:
      "Online course platform for a learning company, with courses, quizzes and a dashboard.",
    tags: ["E-Learning", "Students"],
    categories: ["web", "ai"],
    coverBg: "#06214d",
    cover: {
      kind: "image",
      src: "/projects/lumio.png",
      alt: "Lumio Learning app",
    },
    url: "https://lumio-learning.netlify.app",
  },
  {
    slug: "driftwatch",
    name: "Driftwatch",
    year: "2026",
    description:
      "Shipment disruption management for freight teams: incidents, hub health and a live network map.",
    tags: ["Dashboard", "Logistics"],
    categories: ["dash"],
    coverBg: "#10202f",
    cover: {
      kind: "image",
      src: "/projects/driftwatch.jpg",
      alt: "Driftwatch disruption dashboard",
    },
    url: "https://driftwatch-logistics.netlify.app",
  },
  {
    slug: "hue-and-co",
    name: "HUE & CO",
    year: "2026",
    description:
      "Clothing store where you upload a photo and AI tries the outfit on you, with a 360° view.",
    tags: ["E-commerce", "AI try-on"],
    categories: ["web", "ai"],
    coverBg: "#2a1a10",
    cover: {
      kind: "image",
      src: "/projects/hue-co.png",
      alt: "HUE & CO clothing store",
    },
    url: "https://hue-and-co.netlify.app/",
  },
  {
    slug: "altrio-erp",
    name: "Altrio Labs ERP",
    year: "2026",
    description: "The first product of my software company, Altrio Labs.",
    tags: ["My product", "ERP"],
    categories: ["dash"],
    coverBg: "#06214d",
    cover: {
      kind: "image",
      src: "/projects/altrio-erp.webp",
      alt: "Altrio Labs ERP dashboard",
    },
    url: "https://www.altriolabs.com/products/altrio-erp",
  },
  {
    slug: "cfps",
    name: "CFPS Law College",
    year: "2025",
    description:
      "Official website for CfPS Law College in Sri Lanka, built from Wordpress.",
    tags: ["Wordpress"],
    categories: ["web", "product"],
    coverBg: "#10202f",
    cover: {
      kind: "image",
      src: "/projects/cfps.png",
      alt: "CFPS Law College website",
    },
    url: "https://cfps.edu.lk/",
    linkText: "Visit website",
    cta: "Visit the site",
  },
  {
    slug: "sweat-stacks",
    name: "Sweat Stacks",
    year: "2025",
    description:
      "Sweat Stacks is fitness app based in Australia, built from React Native.",
    tags: ["React Native", "Expo"],
    categories: ["mobile", "product"],
    coverBg: "#242c0b",
    cover: {
      kind: "image",
      src: "/projects/sweatstacks.png",
      alt: "Sweat Stacks app home screen",
    },
    url: "https://play.google.com/store/apps/details?id=com.joinforge.club",
    linkText: "Google Play",
    cta: "Get the app",
  },
  {
    slug: "stratapages",
    name: "Strata Pages",
    year: "2025",
    description:
      "Stratapages mobile app based in Australia, built from React Native.",
    tags: ["React Native", "Expo"],
    categories: ["mobile", "product"],
    coverBg: "#10202f",
    cover: {
      kind: "image",
      src: "/projects/stratapages-app.png",
      alt: "Strata Pages app home screen",
    },
    url: "https://apps.apple.com/lk/app/stratapages/id6749838733",
    linkText: "App Store",
    cta: "Get the app",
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
  body: "This year I started Altrio Labs, a small software company whose first product is an ERP. I’m now going deeper into AI engineering with Python, LangChain and LangGraph, building assistants that live inside a product, explain themselves and ask before they act.",
  skills: [
    {
      icon: "layout",
      title: "Web apps",
      detail: "React, Next.js, Wordpress, Tailwind CSS",
    },
    {
      icon: "server",
      title: "Back-end",
      detail: "Node.js, Express, REST APIs",
    },
    {
      icon: "sparkles",
      title: "AI features",
      detail: "Python, LangChain, LangGraph, OpenAI API",
      accent: true,
    },
    {
      icon: "smartphone",
      title: "Mobile apps",
      detail: "React Native, Expo, ios, Android",
    },
  ],
};

export type Job = {
  role: string;
  company: string;
  /** Optional: links the company name (opens in a new tab) */
  companyUrl?: string;
  location: string;
  start: string;
  /** null = current role, shown as experience.present */
  end: string | null;
  /** Optional one-line description of what you did there */
  summary?: string;
  /** Optional tags, e.g. the main tools */
  tags?: string[];
};

/** Newest first. Add a summary and tags to any role to say more about it. */
const jobs: Job[] = [
  {
    role: "Founder",
    company: profile.company.name,
    companyUrl: profile.company.url,
    location: "Sri Lanka",
    start: "2026",
    end: null,
    summary: "Started a small software company. Its first product is an ERP.",
  },
  {
    role: "Software Engineer",
    company: "Strata Pages",
    companyUrl: "https://stratapages.com.au",
    location: "Melbourne, Australia",
    start: "Dec 2024",
    end: null,
    summary:
      "Website and mobile app for an Australian property management platform.",
  },
  {
    role: "Full Stack Developer",
    company: "nextdrive.lk",
    companyUrl: "https://nextdrive.lk",
    location: "Colombo, Sri Lanka",
    start: "Jul 2024",
    end: "Dec 2024",
  },
  {
    role: "Intern Software Engineer",
    company: "Four Corners Lanka",
    companyUrl: "https://fclanka.com/",
    location: "Colombo, Sri Lanka",
    start: "Dec 2023",
    end: "Jul 2024",
  },
  {
    role: "Web Developer",
    company: "Faculty of Digital",
    location: "Colombo, Sri Lanka",
    start: "Jun 2023",
    end: "Aug 2023",
  },
];

export const experience = {
  eyebrow: "Experience",
  title: "Where I’ve worked",
  present: "Now",
  jobs,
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
  siteUrl: "https://portfolio.altriolabs.com/",
  title: `${profile.name} | ${profile.title}`,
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
  credit: "",
};

/** Helpers */
export const hostOf = (url: string) => new URL(url).host.replace(/^www\./, "");
export const linkLabel = (p: Project) =>
  p.linkText ?? (p.url ? hostOf(p.url) : "Live demo");
export const ctaLabel = (p: Project) =>
  p.cta ?? (p.url ? "Visit site" : "Coming soon");
export const countFor = (id: "all" | Category) =>
  id === "all"
    ? projects.length
    : projects.filter((p) => p.categories.includes(id)).length;
