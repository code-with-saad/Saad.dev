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
    tagline: "Color and theme tool with AI palette suggestions",
    description:
      "A launched tool for building UI color themes, testing contrast and sharing them by link, with AI palette suggestions. Built for search and AI answer engines from day one.",
    caseStudy:
      "Palettero lets designers and developers try a palette on a real page instead of a swatch grid. You pick or generate a palette, see it applied to templates, check contrast, and export it or share it with a link. AI suggestions come from Gemini, Grok and Workers AI, the app runs on Cloudflare Workers, themes live in Supabase Postgres, and every change goes through Playwright and Vitest in GitHub Actions before it ships.",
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
    image: "/projects/mockups/palettero.png",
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
      "Website for an online Quran academy, rebuilt at CheelTech LLC on EmDash CMS, Astro and Cloudflare Workers after the old WordPress site was hacked. PageSpeed 98 on desktop and 100 on mobile.",
    caseStudy:
      "The academy teaches recitation, tajweed and memorization one to one, to students in more than five countries. Its WordPress site had been compromised, so we moved the content to EmDash CMS and rebuilt the site on Astro with server rendering on Cloudflare Workers, D1 for the database and R2 for media. Editors now manage courses, monthly plans, teachers, testimonials, FAQs and site settings from the dashboard, and the site has Arabic pages for students in the GCC. Desktop first paint is 0.3 seconds, with zero blocking time and zero layout shift on mobile.",
    tech: [
      "Astro",
      "TypeScript",
      "EmDash CMS",
      "Cloudflare Workers",
      "Cloudflare D1",
      "Cloudflare R2",
      "Zod",
    ],
    image: "/projects/mockups/kanwal.png",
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
    tagline: "Multi-tenant restaurant POS",
    description:
      "Point of sale for restaurants and cafes, with cashier, kitchen, waiter and admin screens, from table orders to billing and sales reports.",
    caseStudy:
      "Each restaurant is its own organization and every record is scoped to it, so one deployment serves many businesses. Staff sign in with a role (admin, manager, cashier, kitchen or waiter), or with a custom role that only sees the modules it is given. The API is Express and Mongoose across 13 models, and the admin side charts sales with Recharts.",
    tech: ["React", "Vite", "Node.js", "Express", "MongoDB", "Recharts"],
    image: "/projects/mockups/dinepine-pos.png",
    live: "https://dinepine-pos.vercel.app",
    github: "https://github.com/code-with-saad/POS",
    hardCalls: [
      {
        title: "One database, many restaurants",
        body: "every document carries its organization, and the API filters by it on every request, so one restaurant never sees another's data.",
      },
      {
        title: "Roles plus module permissions",
        body: "fixed roles cover most staff, and a custom role gets a whitelist of modules, checked in middleware and mirrored in the navigation.",
      },
      {
        title: "Locked-down API",
        body: "JWT auth with bcrypt hashing, Helmet headers, CORS limited to known origins, and rate limiting on the API.",
      },
    ],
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
      "Multi-role SaaS for running expos end to end: organizers plan events and booth layouts, exhibitors apply for booths, and attendees register with QR-code tickets.",
    caseStudy:
      "Expo organizers still juggle spreadsheets, email chains and PDF floor plans. EventSphere puts the whole lifecycle in one app with four roles: a SuperAdmin who approves organizers, organizers who create events, design booth layouts and schedule sessions, exhibitors who apply and pick booths, and attendees who register, get QR tickets and check in with a live camera scanner. Every role gets its own analytics. Built in TypeScript on both ends, with React and Vite on the front and Express and MongoDB on the back.",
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
    image: "/projects/mockups/eventsphere.png",
    live: null,
    github: "https://github.com/code-with-saad/eventsphere",
    post: "https://www.linkedin.com/feed/update/urn:li:activity:7503135119826837504/",
    hardCalls: [
      {
        title: "Expo lifecycle as a state machine",
        body: "events move from Draft to Published to Ongoing to Completed on their own, driven by dates, so no one has to flip them by hand.",
      },
      {
        title: "Different sign-up rules per role",
        body: "exhibitors and attendees verify by email OTP, while organizer accounts wait for SuperAdmin approval.",
      },
      {
        title: "Short-lived tokens",
        body: "a 15-minute access token kept in memory and a refresh token that rotates on every use, with silent refresh on a 401.",
      },
      {
        title: "Drag-and-drop floor plans and waitlists",
        body: "organizers lay out booths on an interactive plan, and full sessions keep a waitlist that promotes the next attendee automatically.",
      },
    ],
    featured: true,
    group: "main",
  },
  {
    slug: "impact-awards",
    name: "Impact Awards Microsite",
    categories: ["Client work", "Frontend"],
    year: "2026",
    tagline: "Animated awards microsite, designed and built end to end",
    description:
      "Microsite for an engineering and facilities awards programme in Dubai. I designed the whole page and built it with Three.js particles, GSAP scroll animation and Lenis smooth scrolling.",
    caseStudy:
      "The brief was a launch page for the 2027 edition: explain the awards, list the categories, take nominations and sell sponsorship packages, with a gallery and video from the previous year. I designed every section, then built it in plain HTML, CSS and JavaScript so it could drop into the publisher's existing site. The hero year is drawn from Three.js particles, sections animate in with GSAP ScrollTrigger, and Lenis keeps the scrolling smooth on every device. Built at CheelTech LLC.",
    tech: ["HTML", "CSS", "JavaScript", "Three.js", "GSAP", "Lenis"],
    image: "/projects/mockups/impact-awards.png",
    live: null,
    github: null,
    hardCalls: [
      {
        title: "No framework",
        body: "plain HTML, CSS and JavaScript, so the page drops into the publisher's site without a build step.",
      },
      {
        title: "Three.js particle hero",
        body: "the year in the hero is formed from gold particles rendered in WebGL.",
      },
      {
        title: "GSAP ScrollTrigger with Lenis",
        body: "section reveals and marquees are tied to scroll position, with Lenis smoothing the scroll so the animations stay in step.",
      },
    ],
    featured: false,
    group: "main",
  },
  {
    slug: "signsolution",
    name: "SignSolution",
    categories: ["Product", "Frontend"],
    year: "2026",
    tagline: "Website revamp for CheelTech's email signature product",
    description:
      "New website for SignSolution, CheelTech LLC's own platform for managing team email signatures and campaign banners from one dashboard.",
    caseStudy:
      "SignSolution turns every email a team sends into a place to promote a launch, event or sponsor. For the revamp, I wanted visitors to understand the product by trying it rather than reading a feature list, so I built a use-case switcher for launches, events, sponsorships and awards, a reach estimator for banner views and clicks, and a chaptered video walkthrough that jumps to the part you want.",
    tech: ["Next.js", "React", "Vercel"],
    image: "/projects/mockups/signsolution.png",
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
    tagline: "E-commerce store with Stripe checkout",
    description:
      "E-commerce store with a full catalog, persistent cart, Stripe checkout, order tracking and an admin dashboard with analytics. CodeAlpha internship, task 1.",
    caseStudy:
      "Shoppers search, filter by category, price and stock, and sort the catalog, then pay through a Stripe PaymentIntent flow and download PDF invoices from their order history. A guest cart merges into the account on login. Admins manage products and order status and see a 30-day revenue and order chart. JWT auth with user and admin roles, light and dark mode, and a mobile filter drawer.",
    tech: ["React", "Vite", "Node.js", "Express", "MongoDB", "Stripe", "Recharts"],
    image: "/projects/mockups/nexoria.png",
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
      "Trello-style project management for small teams: Kanban boards, roles and invites, task details and live updates through Ably. CodeAlpha internship, task 3.",
    caseStudy:
      "Teams get boards with custom columns and drag and drop, plus list and calendar views. Cards hold markdown descriptions, assignees, labels, priorities, due dates, checklists, Cloudinary attachments and threaded comments with mentions. Owner, admin, member and viewer roles are checked on the server, invites go by username, email or a revocable link, and notifications cover assignments, mentions and due dates. Search, a Ctrl+K command palette, an activity log and a project dashboard round it out.",
    tech: ["React", "Vite", "Node.js", "Express", "MongoDB", "Ably", "Cloudinary"],
    image: "/projects/mockups/huddle.png",
    live: "https://huddle-xyz.vercel.app/",
    github: "https://github.com/code-with-saad/CodeAlpha_Huddle",
    hardCalls: [
      {
        title: "Ably instead of raw WebSockets",
        body: "the API runs on Vercel serverless functions, which cannot hold socket connections, so it publishes to Ably and browsers subscribe with token auth.",
      },
      {
        title: "Roles enforced on the server",
        body: "every request checks the caller's role in that project, not just the buttons shown in the UI.",
      },
      {
        title: "Nothing is hard deleted",
        body: "tasks, columns and projects are archived and can be restored, and bulk actions come with Undo.",
      },
    ],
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
      "Social platform with posts and photos, follows, likes, comments, reshares, trending hashtags and live notifications, plus an admin dashboard. CodeAlpha internship, task 2.",
    caseStudy:
      "The home feed has Everyone and Following tabs with cursor-based pagination, so it never loads the whole database. Hashtags link to tag pages and trend over the last 48 hours, and suggested people come from who your friends already follow. Admins get an activity chart, a reports queue for posts and profiles, an audit trail and CSV exports. Mobile-first, with WCAG AA contrast and keyboard support.",
    tech: ["React", "Redux Toolkit", "Node.js", "Express", "MongoDB", "Cloudinary"],
    image: "/projects/mockups/circl.png",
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
    tagline: "Farmers market pre-order platform",
    description:
      "Customers find nearby farmers markets on a map, pre-order produce for a pickup slot and pay cash at pickup. Built by Team Omniverse for TechWiz 7.",
    caseStudy:
      "Three roles: customers browse markets and order, farmers manage their stall, stock and orders, and an admin approves farmers and runs the platform. Markets are shown with OpenStreetMap and Leaflet, with routes and Google Maps links. The app is available in English and Urdu with right-to-left layout. Built in the End-to-End Web Solutions category of TechWiz 7.",
    tech: ["React", "Vite", "Node.js", "Express", "MongoDB", "Leaflet", "Bootstrap"],
    image: "/projects/mockups/marketlink.png",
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
      "Responsive catalog for a uniform supplier, with client-side filtering across medical, school and workwear lines. My first-semester project at Aptech.",
    caseStudy:
      "A multi-page site with a filterable product catalog and about, contact and feedback pages, built without a framework.",
    tech: ["JavaScript", "HTML", "CSS", "Tailwind CSS"],
    image: "/projects/mockups/a1uniforms.png",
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
    tagline: "Vaccination booking and management",
    description:
      "Vaccination booking system: patients book slots at hospitals and track their appointments, while admins manage vaccine stock and approve bookings.",
    caseStudy:
      "Patients register, book an appointment based on each center's availability and follow its status. The admin portal shows totals for bookings, vaccines and users, tracks vaccine inventory across centers, and approves or updates booking requests.",
    tech: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    image: "/projects/mockups/covidcare.png",
    live: "https://covid-care.infinityfree.io/",
    github: "https://github.com/code-with-saad/Covid-Care",
    featured: false,
    group: "earlier",
  },
];
