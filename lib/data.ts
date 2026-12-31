export interface ProjectPipelineStep {
  title: string;
  detail: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  tech: string[];
  liveUrl: string;
  displayUrl?: string;
  githubUrl: string;
  image: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
  pipeline?: ProjectPipelineStep[];
}

export const siteData = {
  name: "Bhavesh Patil",
  role: "Full-Stack Developer",
  tagline:
    "I build full-stack web applications with React, Next.js, TypeScript, and Node.js — turning ideas into fast, maintainable software.",
  email: "plbhavesh88@gmail.com",
  github: "https://github.com/BhaveshP888",
  linkedin: "https://www.linkedin.com/in/bhaveshh-patil/",
  resumeUrl: "/resume", // dynamically redirects via app/resume/route.ts using RESUME_URL env
  availableForWork: true,
  availabilityLabel: "Looking for Opportunities",

  about:
    "I'm a full-stack developer who likes turning raw ideas into working products using React, Next.js, and Node.js. I enjoy working across the whole stack — from clean, responsive interfaces to APIs, databases, and deployment — and I care about writing straightforward code that's easy to read, test, and maintain.",

  skills: {
    Frontend: [
      "React 19",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "Redux Toolkit",
      "shadcn/ui",
      "Vite",
    ],
    "Backend & Data": [
      "Node.js",
      "Express.js",
      "Fastify",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "Turso LibSQL",
      "SQLite",
      "Prisma ORM",
      "MongoDB",
    ],
    "Tools & Services": [
      "Docker",
      "Bun",
      "Turborepo",
      "Git",
      "CI/CD",
      "Supabase Auth",
      "Gemini API",
      "Zod",
      "Vitest",
    ],
  },

  projects: [
    {
      id: "decode",
      title: "Decode",
      category: "Full-Stack · AI",
      tagline: "Food and medicine label scanner with allergen alerts and ingredient breakdowns.",
      description:
        "Scan packaged food and medicine labels from a photo, barcode lookup, or pasted text. Personal allergen conflicts appear above the overall safety score, matched ingredients link EFSA and FDA safety references, and users can compare products side by side, track recurring additives, or ask follow-up questions in the Health Guru chat backed by pgvector search.",
      tech: [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "Vercel AI SDK",
        "Gemini API",
        "PostgreSQL",
        "pgvector",
        "Prisma 7",
        "Supabase",
        "Zod",
      ],
      liveUrl: "https://decode-dusky.vercel.app/",
      displayUrl: "decode-dusky.vercel.app",
      githubUrl: "https://github.com/BhaveshP888/Decode",
      image: "/decodeai_hero.png",
      imageWidth: 1920,
      imageHeight: 1036,
      imageAlt:
        "Decode landing screen showing an interactive Citrus Zero Energy Drink label breakdown with a 3.4/10 safety score and flagged Sodium Benzoate and Acesulfame K additives.",
    },
    {
      id: "tessera",
      title: "Tessera",
      category: "Local-First · Web & Extension",
      tagline: "End-to-end encrypted bookmark manager with offline sync and a browser extension.",
      description:
        "An offline-capable bookmark manager with client-side WebCrypto encryption (PBKDF2 + XChaCha20-Poly1305) so plaintext URLs, notes, and tags stay on-device. Includes instant SQLite FTS5 and trigram fuzzy search, a PIN-protected Private Vault, multi-device delta sync with vector clocks, encrypted GitHub Gist backups, and a Manifest V3 Chrome/Firefox extension.",
      tech: [
        "React 19",
        "TypeScript",
        "Zustand",
        "Fastify",
        "Turso LibSQL",
        "SQLite",
        "WebCrypto",
        "Bun",
        "Turborepo",
        "Docker",
      ],
      liveUrl: "https://tesserabm.pages.dev",
      displayUrl: "tesserabm.pages.dev",
      githubUrl: "https://github.com/BhaveshP888/Tessera-Auth",
      image: "/tessera_hero.png",
      imageWidth: 1920,
      imageHeight: 1147,
      imageAlt:
        "Tessera workspace displaying a 3-column masonry grid of local demo bookmarks, folders, tags, Private Vault navigation, and instant search bar.",
    },
    {
      id: "disqueue",
      title: "DisQueue",
      category: "Backend · Distributed Systems",
      tagline: "Background task queue and sliding-window rate-limiting service.",
      description:
        "Handles burst API traffic and offloads slow jobs like emails, webhooks, and image/PDF processing to background workers. Uses an atomic Lua script on Redis Sorted Sets for per-key rate limiting, BullMQ workers with exponential backoff retries, Dead-Letter Queue escalation with manual re-queueing, PostgreSQL job tracking, and a React monitoring dashboard.",
      tech: [
        "Node.js",
        "Express.js",
        "TypeScript",
        "Redis",
        "BullMQ",
        "PostgreSQL",
        "Prisma ORM",
        "Docker",
        "React",
      ],
      liveUrl: "",
      githubUrl: "https://github.com/BhaveshP888/DisQueue",
      image: "",
      pipeline: [
        { title: "REST Gateway", detail: "Express 5 + API Key Auth" },
        { title: "Lua Rate Limiter", detail: "Redis ZSET Window" },
        { title: "BullMQ Workers", detail: "Exponential Backoff" },
        { title: "DLQ & Postgres", detail: "Job Log + Re-queue" },
      ],
    },
  ] satisfies Project[],
};

export type SkillsCategory = keyof typeof siteData.skills;
