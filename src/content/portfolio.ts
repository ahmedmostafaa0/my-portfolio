/**
 * Single source of truth for every word on the site.
 * All content is drawn from Ahmed Mostafa's CV (D:\cv\Ahmed_Mostafa.tex,
 * the LaTeX source the PDF was generated from). Nothing here is invented:
 * no extra metrics, no employers, no dates beyond what the CV states.
 */

export const profile = {
  name: "Ahmed Mostafa",
  firstName: "Ahmed",
  lastName: "Mostafa",
  role: "Junior Full-Stack Developer",
  specialisms: "React, Next.js, TypeScript and Node.js",
  location: "Cairo, Egypt",
  email: "a7med.mostafa.s3d@gmail.com",
  linkedin: "https://linkedin.com/in/ahmed-mostafa-b71ab8367",
  linkedinLabel: "linkedin.com/in/ahmed-mostafa-b71ab8367",
  github: "https://github.com/ahmedmostafaa0",
  githubLabel: "github.com/ahmedmostafaa0",
} as const;

export const tickerItems: readonly string[] = [
  "Full-stack developer",
  "3 apps deployed",
  "React · Next.js · TypeScript · Node.js",
  "Stripe ✓",
  "Socket.IO ✓",
  "MongoDB ✓ PostgreSQL ✓",
  "Cairo, Egypt",
  "All exhibits live — click and check",
];

export interface EvidenceStat {
  value: string;
  label: string;
}

export const evidenceStats: readonly EvidenceStat[] = [
  { value: "3", label: "Apps built & deployed" },
  { value: "2", label: "Databases in production" },
  { value: "90h", label: "ITI MEARN internship" },
  { value: "2025", label: "CS graduate, Nahda Univ." },
];

export const summaryParagraphs: readonly string[] = [
  "Junior Full-Stack Developer specialising in **React, Next.js, TypeScript and Node.js**. Built and deployed **3 full-stack applications** with authentication, payments and real-time features across **2 databases (MongoDB and PostgreSQL)**.",
  "Comfortable taking a feature **from database schema to a deployed, responsive UI**. Seeking a junior full-stack role owning real tickets under senior mentorship.",
  "Completed a **90-hour MEARN internship at ITI** (Jul–Aug 2024) and a BSc Computer Science at Nahda University (2021–2025). Arabic native, English B2.",
];

export interface Particular {
  term: string;
  value: string;
}

export const particulars: readonly Particular[] = [
  { term: "Location", value: "Cairo, Egypt" },
  { term: "Specialism", value: "Full-stack · React / Node" },
  { term: "Databases", value: "MongoDB · PostgreSQL" },
  { term: "Degree", value: "BSc CS, Nahda University, 2025" },
  { term: "Languages", value: "Arabic native · English B2" },
  { term: "Objective", value: "Junior full-stack role" },
];

export type LayerKey = "frontend" | "backend" | "data" | "auth" | "payments" | "realtime";

export interface Layer {
  key: LayerKey;
  label: string;
  detail: string;
  evidence: readonly string[];
}

export const layers: readonly Layer[] = [
  {
    key: "frontend",
    label: "Frontend",
    detail:
      "React and Next.js interfaces in all three apps — a responsive storefront, marketplace and booking UI.",
    evidence: [
      "Exhibit A · Next.js storefront + admin",
      "Exhibit B · Next.js marketplace",
      "Exhibit C · React booking UI",
    ],
  },
  {
    key: "backend",
    label: "Backend API",
    detail:
      "Node.js and Express.js APIs behind every exhibit — routing, business logic and the data layer.",
    evidence: [
      "Exhibit A · Express + MongoDB API",
      "Exhibit B · Next.js API routes + Prisma",
      "Exhibit C · Express booking API",
    ],
  },
  {
    key: "data",
    label: "Databases",
    detail:
      "Both databases in deployed work: MongoDB (via Mongoose) in two exhibits, PostgreSQL via Prisma in the third.",
    evidence: ["Exhibit A · MongoDB", "Exhibit B · PostgreSQL + Prisma", "Exhibit C · MongoDB"],
  },
  {
    key: "auth",
    label: "Auth & Roles",
    detail:
      "Authentication with role-based permissions in every app — JWT and NextAuth, 2–3 roles per system.",
    evidence: [
      "Exhibit A · Auth + Zustand session state",
      "Exhibit B · NextAuth, employer/seeker roles",
      "Exhibit C · JWT, 3 roles with permissions",
    ],
  },
  {
    key: "payments",
    label: "Payments",
    detail:
      "Stripe integrated end-to-end in two exhibits — secure checkout and order flows, not placeholders.",
    evidence: [
      "Exhibit A · Stripe checkout + order tracking",
      "Exhibit B · Stripe payments for employers",
    ],
  },
  {
    key: "realtime",
    label: "Real-time",
    detail:
      "Socket.IO updates that land instantly — notifications and availability without page refreshes.",
    evidence: [
      "Exhibit B · Real-time notifications",
      "Exhibit C · Real-time availability, all roles",
    ],
  },
];

export const stackLayersClearMessage =
  "Highlight cleared — all three exhibits shown in full below. Pick another layer to interrogate it.";

export interface SkillGroup {
  title: string;
  stamp: string;
  note: string;
  core?: boolean;
  skills: readonly Skill[];
}

export interface Skill {
  name: string;
  /** Proven in a deployed exhibit (the CV's "Core Stack"). */
  proven?: boolean;
}

export const skillGroups: readonly SkillGroup[] = [
  {
    title: "Core stack",
    stamp: "Proven in production",
    note: "Technologies evidenced in the three deployed exhibits.",
    core: true,
    skills: [
      { name: "React", proven: true },
      { name: "Next.js", proven: true },
      { name: "TypeScript", proven: true },
      { name: "JavaScript" },
      { name: "Node.js", proven: true },
      { name: "Express.js", proven: true },
      { name: "Tailwind CSS" },
      { name: "MongoDB", proven: true },
      { name: "Mongoose" },
      { name: "PostgreSQL", proven: true },
      { name: "Prisma", proven: true },
      { name: "Socket.IO", proven: true },
      { name: "JWT" },
      { name: "NextAuth.js", proven: true },
      { name: "Stripe", proven: true },
      { name: "Zustand" },
      { name: "Git · GitHub · Vercel" },
    ],
  },
  {
    title: "Interface toolkit",
    stamp: "Frontend",
    note: "Styling systems and responsive layout.",
    skills: [
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "Vite" },
      { name: "Bootstrap" },
      { name: "Material UI" },
      { name: "shadcn/ui" },
      { name: "Responsive Design" },
    ],
  },
  {
    title: "Additional",
    stamp: "On the record: still learning",
    note: "Studied and explored — ask me about any of them in interview.",
    skills: [
      { name: "Python" },
      { name: "SQL" },
      { name: "Redux Toolkit" },
      { name: "TanStack Query" },
      { name: "GraphQL" },
      { name: "REST APIs" },
      { name: "OAuth 2.0" },
      { name: "Jest" },
      { name: "Docker" },
      { name: "AWS" },
      { name: "GitHub Actions" },
      { name: "CI/CD" },
      { name: "Cloudinary" },
      { name: "Swagger" },
      { name: "Resend" },
    ],
  },
];

export interface Project {
  exhibit: string;
  artClass: string;
  artLabel: string;
  name: string;
  tagline: string;
  /** Bullet text with **marker** spans rendered highlighted. */
  bullets: readonly string[];
  technologies: readonly string[];
  liveUrl: string;
  repoUrl: string;
  layers: readonly LayerKey[];
}

export const projects: readonly Project[] = [
  {
    exhibit: "A",
    artClass: "art-blue",
    artLabel: "Exhibit A — E-commerce",
    name: "Baby Shop",
    tagline: "two apps in one: shopfront + admin desk",
    bullets: [
      "Full-stack e-commerce serving **2 applications** — a customer storefront and an admin dashboard for product and order management.",
      "**Stripe payments end-to-end** — secure checkout and order tracking from placement to fulfilment.",
      "Secure authentication plus centralised **Zustand** state, keeping cart and session consistent across every view.",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Zustand",
      "Stripe API",
    ],
    liveUrl: "https://baby-shop-client.vercel.app/",
    repoUrl: "https://github.com/ahmedmostafaa0/baby-shop",
    layers: ["frontend", "backend", "data", "auth", "payments"],
  },
  {
    exhibit: "B",
    artClass: "art-green",
    artLabel: "Exhibit B — Marketplace",
    name: "Job List",
    tagline: "employers post, seekers find — no refresh needed",
    bullets: [
      "Job marketplace connecting **2 user types** — employers and job seekers — through role-based workflows.",
      "Job posting, advanced search and filtering, and **Stripe payments** for employers.",
      "**Real-time notifications with Socket.IO** — updates land instantly, without page refreshes.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "NextAuth.js",
      "Stripe",
      "Tailwind CSS",
    ],
    liveUrl: "https://job-list-ashen.vercel.app/",
    repoUrl: "https://github.com/ahmedmostafaa0/job-list",
    layers: ["frontend", "backend", "data", "auth", "payments", "realtime"],
  },
  {
    exhibit: "C",
    artClass: "art-red",
    artLabel: "Exhibit C — Booking system",
    name: "Classroom Booking",
    tagline: "three roles, built to prevent double-bookings",
    bullets: [
      "Booking platform for **3 user roles** — students, faculty and administrators — each with role-specific permissions.",
      "**JWT authentication**, booking management, and availability validation that prevents conflicting reservations.",
      "**Real-time availability via Socket.IO** across all three roles — change a booking, everyone sees it.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "JWT",
      "Tailwind CSS",
    ],
    liveUrl: "https://classroom-booking-eight.vercel.app/",
    repoUrl: "https://github.com/ahmedmostafaa0/Classroom-Booking",
    layers: ["frontend", "backend", "data", "auth", "realtime"],
  },
];

export interface JourneyEntry {
  date: string;
  title: string;
  bullets?: readonly string[];
  body?: string;
}

export const journey: readonly JourneyEntry[] = [
  {
    date: "Jul 2024 — Aug 2024",
    title: "MEARN Stack Development Intern · ITI",
    bullets: [
      "**90-hour** internship over 2 months — end-to-end web application development.",
      "Built frontend interfaces and backend functionality across **MongoDB, Express.js, React and Node.js**.",
      "Routing, APIs, databases and UI through hands-on development exercises.",
    ],
  },
  {
    date: "Oct 2021 — Jul 2025",
    title: "BSc Computer Science · Nahda University",
    body: "Faculty of Computer Science. Relevant coursework: Data Structures and Algorithms, Database Systems, Software Engineering, Web Development.",
  },
  {
    date: "Training",
    title: "Full Stack Web Development · Mahara Tech (MCIT Egypt)",
    body: "Courses covering React.js, Node.js, MongoDB and TypeScript.",
  },
];
