export type Tech =
  | "node" | "express" | "react" | "next" | "postgres" | "docker" | "nginx"
  | "aws" | "kafka" | "redis" | "tailwind" | "framer" | "gsap" | "three"
  | "django" | "flask" | "php" | "shopify" | "reactquery" | "dotnet" | "zoho" | "Postman" | "typescript" | "java" | "springboot";

export interface Experience {
  slug: string;
  company: string;
  role: string;
  start: string;
  end: string; // "Present" marks the entry as current
  location?: string;
  tech: Tech[];
  highlights: string[];
}

export const experience: Experience[] = [
  {
    slug: "medisetu",
    company: "MediSetu", // TODO: confirm actual company name
    role: "Software Engineer",
    start: "May 2026",
    end: "Dec 2026",
    tech: ["react", "node", "express", "postgres", "docker", "nginx", "aws","zoho","redis","next"],
    highlights: [
      "Core engineer on a healthcare SaaS (AppointMyDoctor for patients, MediSetu for clinics). Worked on the pilot run, joined client demos and gave product input.",
      "Cut API response latency from 100–200 ms to 3–5 ms by optimizing backend APIs and database queries.",
      "Built doctor and clinic search in Hindi, English and Hinglish on PostgreSQL, and used pg-boss for background jobs, avoiding the cost of Elasticsearch and a separate queue.",
      "Designed a notification module for push, in-app, WhatsApp and email, with real-time updates using Server-Sent Events and Redis.",
      "Integrated Zoho Payments, the Meta WhatsApp API and ABHA health-ID linking, and built secure appointment, prescription and invoice APIs.",
      "Tested releases with Postman, Playwright and k6, and deployed with Docker, Nginx, Utho and AWS CloudWatch.",
    ],
  },
  {
    slug: "kuchoriya",
    company: "Kuchoriya TechSoft", // TODO: confirm spelling
    role: "Full Stack Developer",
    start: "Jan 2026",
    end: "May 2026",
    tech: ["node", "express", "postgres", "aws", "react","next"],
    highlights: [
      "Designed a multi-tenant architecture with isolated per-company databases for a SaaS CRM.",
      "Built and maintained 30+ REST APIs with JWT authentication and RBAC across 5+ user roles.",
      "Integrated HLS (m3u8) adaptive streaming with AWS S3, supporting 5GB+ media files across devices.",
    ],
  },
  {
    slug: "bharg-it",
    company: "Bharg IT Solutions",
    role: "MERN Developer",
    start: "Jan 2024",
    end: "Jun 2024",
    tech: ["react", "reactquery", "node", "express", "dotnet"],
    highlights: [
      "Migrated a Hospital ERP backend from .NET to Node.js and Express while preserving core functionality.",
      "Sped up slow MySQL queries with indexing and query tuning.",
      "Cut page-load time and layout shift with React Query caching, prefetching and background sync.",
    ],
  },
  {
    slug: "freelance",
    company: "Freelance",
    role: "Full-Stack Developer",
    start: "Aug 2024",
    end: "Present",
    tech: ["next", "react", "gsap", "framer", "django", "flask", "php", "shopify","springboot"],
    highlights: [
      "Design, build and deploy end-to-end websites for independent clients, including legacy-marble.com and skilltyro.com.",
      "Animated front-ends with GSAP, Framer Motion and Three.js.",
      "Picked the stack per client's needs and budget: Django, Flask, PHP or Shopify.",
    ],
  },
];