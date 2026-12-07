export type ProjectGroup = "main" | "earlier";

export interface Project {
  slug: string;
  name: string;
  categories: string[];
  year: string;
  tagline: string;
  description: string;
  tech: string[];
  image: string | null;
  /** Extra screenshots for the case-study gallery; `image` stays the cover. */
  gallery?: string[];
  live: string | null;
  github: string | null;
  post?: string | null;
  caseStudy?: string;
  hardCalls?: { title: string; body: string }[];
  featured: boolean;
  group: ProjectGroup;
}

export const PROJECTS: Project[] = [
  {
    slug: "palettero",
    name: "Palettero",
    categories: ["SaaS", "Full Stack"],
    year: "2026",
    tagline: "Launched color and theme tool with AI palette suggestions",
    description:
      "A launched product for editing color themes, with AI palette suggestions and shareable links. Built for search and AI answer engines (AEO and GEO). Tested with Playwright and Vitest, shipped through GitHub Actions CI.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS v4",
      "Supabase",
      "PostgreSQL",
      "Cloudflare Workers",
      "PostHog",
      "Gemini",
      "Grok",
      "Workers AI",
      "Zustand",
      "Zod",
      "Playwright",
      "Vitest",
      "GitHub Actions",
    ],
    image: "/projects/palettero.png",
    live: "https://app.palettero.workers.dev/",
    github: null,
    hardCalls: [
      {
        title: "Cloudflare Workers and Workers AI",
        body: "the app and the AI palette calls run on one edge runtime, with the landing page and share links served from the same deploy.",
      },
      {
        title: "Supabase and PostgreSQL",
        body: "themes and share links are stored in relational tables.",
      },
      {
        title: "Playwright and Vitest in GitHub Actions",
        body: "UI and unit tests run on every change before it ships.",
      },
      {
        title: "SEO and AI answer engines (AEO and GEO) from day one",
        body: "the landing page is written for search engines and AI answer engines, not only browser visitors.",
      },
    ],
    featured: true,
    group: "main",
  },
  {
    slug: "kanwal-quran-academy",
    name: "Kanwal Quran Academy",
    categories: ["Client work", "Full Stack"],
    year: "2026",
    tagline: "Rebuilt a hacked WordPress site on EmDash CMS",
    description:
      "Website for an online Quran academy serving students worldwide, built at CheelTech LLC. The old WordPress site had been compromised, so we rebuilt it on EmDash CMS and Astro, running on Cloudflare Workers. It scores 98 on desktop and 100 on mobile in PageSpeed Insights, has Arabic pages for students in the GCC, and editors manage courses, plans, teachers and testimonials from the dashboard.",
    tech: [
      "Astro",
      "TypeScript",
      "EmDash CMS",
      "Cloudflare Workers",
      "Cloudflare D1",
      "Cloudflare R2",
      "Zod",
    ],
    image: "/projects/kanwal.png",
    live: "https://kanwalquranacademy.com/",
    github: null,
    hardCalls: [
      {
        title: "Rebuild instead of patching WordPress",
        body: "the old site had been attacked, so we moved only the content and left the WordPress code, themes and database behind.",
      },
      {
        title: "EmDash CMS on Cloudflare Workers",
        body: "pages render at the edge, with D1 for the database and R2 for media, which took PageSpeed to 98 on desktop and 100 on mobile.",
      },
      {
        title: "Arabic pages from the same content",
        body: "editors translate fields such as the brand name in the dashboard, so the Arabic pages for GCC students stay in step with the English ones.",
      },
      {
        title: "Forms that resist spam",
        body: "server-side validation, Cloudflare Turnstile and rate limiting on every form.",
      },
    ],
    featured: true,
    group: "main",
  },
  {
    slug: "dinepine",
    name: "DinePine",
    categories: ["SaaS", "Full Stack"],
    year: "2026",
    tagline: "Restaurant POS SaaS",
    description:
      "Restaurant POS with cashier, kitchen and admin screens, from table orders to billing.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    image: "/projects/dinepine.png",
    live: "https://dinepine-pos.vercel.app",
    github: "https://github.com/code-with-saad/POS",
    featured: true,
    group: "main",
  },
  {
    slug: "eventsphere",
    name: "EventSphere",
    categories: ["SaaS", "Full Stack"],
    year: "2026",
    tagline: "Event and expo management SaaS",
    description:
      "Multi-role event and expo management SaaS for organizers, exhibitors and attendees. Includes a drag-and-drop floor plan editor, an expo lifecycle state machine (Draft, Published, Ongoing, Completed) with date-driven transitions, session waitlists with automatic seat promotion, and QR-code tickets checked in with a live camera scanner.",
    tech: [
      "React",
      "TypeScript",
      "Vite",
      "Node.js",
      "Express",
      "MongoDB",
      "Zod",
      "Cloudinary",
      "Vitest",
    ],
    image: "/projects/eventsphere.png",
    live: null,
    github: "https://github.com/code-with-saad/eventsphere",
    post: "https://www.linkedin.com/feed/update/urn:li:activity:7503135119826837504/",
    featured: true,
    group: "main",
  },
  {
    slug: "signsolution",
    name: "SignSolution",
    categories: ["Client work", "Frontend"],
    year: "2026",
    tagline: "Website revamp for an email signature platform",
    description:
      "New marketing site for SignSolution, a platform where teams manage email signatures and campaign banners from one dashboard. Built at CheelTech LLC so visitors learn the product by trying it: a use-case switcher for launches, events, sponsorships and awards, a reach estimator for banner views and clicks, and a chaptered video walkthrough.",
    tech: ["Next.js", "React", "Vercel"],
    image: "/projects/signsolution.png",
    live: "https://signsolution.xyz/",
    github: null,
    featured: false,
    group: "main",
  },
  {
    slug: "nexoria",
    name: "Nexoria",
    categories: ["Full Stack", "Internship"],
    year: "2026",
    tagline: "E-commerce with Stripe checkout",
    description:
      "E-commerce store with JWT auth and role-based access, product search and filters, a persistent cart with Stripe checkout, order tracking, wishlists, and an admin dashboard with analytics. Light and dark mode. Built during the CodeAlpha internship.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
    image: "/projects/nexoria.png",
    live: "https://codealpha-nexoria.vercel.app/",
    github: "https://github.com/code-with-saad/CodeAlpha_Nexoria",
    featured: false,
    group: "main",
  },
  {
    slug: "huddle",
    name: "Huddle",
    categories: ["Full Stack", "Internship"],
    year: "2026",
    tagline: "Project management with real-time updates",
    description:
      "Trello-style project management tool with drag-and-drop Kanban boards, Owner, Member and Viewer roles with invite links, task checklists, comments and attachments, and in-app notifications. Real-time updates run through Ably, because serverless functions cannot hold WebSocket connections. Built during the CodeAlpha internship.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Ably", "Cloudinary"],
    image: "/projects/huddle.png",
    live: "https://huddle-xyz.vercel.app/",
    github: "https://github.com/code-with-saad/CodeAlpha_Huddle",
    featured: false,
    group: "main",
  },
  {
    slug: "circl",
    name: "Circl",
    categories: ["Full Stack", "Internship"],
    year: "2026",
    tagline: "Social platform",
    description:
      "Social platform with profiles, posts, comments, likes, reposts and follows. JWT auth with bcrypt password hashing, and a paginated feed built from the people you follow. Built during the CodeAlpha internship.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    image: "/projects/circl.png",
    live: "https://codealpha-circl.vercel.app/",
    github: "https://github.com/code-with-saad/CodeAlpha_Circl",
    featured: false,
    group: "main",
  },
  {
    slug: "marketlink",
    name: "MarketLink",
    categories: ["Full Stack"],
    year: "2026",
    tagline: "Farmers market platform",
    description: "Farmers market platform built for TechWiz 7. in the category of End-to-End Web Solutions.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    image: "/projects/marketlink.png",
    live: null,
    github: "https://github.com/code-with-saad/FBA_Omniverse",
    featured: false,
    group: "main",
  },
  {
    slug: "a1uniforms",
    name: "A1 Uniforms",
    categories: ["Frontend"],
    year: "2024",
    tagline: "Uniform catalog",
    description:
      "Responsive uniform catalog with client-side filtering across medical, school and workwear lines.",
    tech: ["JavaScript", "HTML", "CSS", "Tailwind CSS"],
    image: "/projects/a1uniforms.png",
    live: "https://a1uniforms.vercel.app",
    github: "https://github.com/code-with-saad/E-PROJECT",
    featured: false,
    group: "earlier",
  },
  {
    slug: "covidcare",
    name: "COVID Care",
    categories: ["Full Stack"],
    year: "2025",
    tagline: "Vaccination management",
    description:
      "Vaccination management system for citizen scheduling, hospital dose allocation and certificate verification.",
    tech: ["PHP", "MySQL"],
    image: "/projects/covidcare.png",
    live: "https://covid-care.infinityfree.io/",
    github: "https://github.com/code-with-saad/Covid-Care",
    featured: false,
    group: "earlier",
  },
];
