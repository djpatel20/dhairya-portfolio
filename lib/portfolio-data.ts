export interface ExperienceItem {
  id: string;
  role: string;
  type: string;
  period: string;
  bullets: string[];
  tech: string[];
}

export interface ExperienceGroup {
  company: string;
  location: string;
  items: ExperienceItem[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  period: string;
  score: string;
  details: string[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  date: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  githubUrl: string;
  category: "Full-Stack" | "AI" | "Frontend";
  accentFrom: string;
  accentTo: string;
  featured?: boolean;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  category: string;
}

export const PROFILE = {
  name: "Dhairya Patel",
  handle: "djpatel20",
  monogram: "DP",
  location: "Ahmedabad, India",
  subtitles: [
    "Software Engineer",
    "Full-Stack Developer",
    "Always Learning",
  ],
  statusText: "Building · Ahmedabad, India",
  email: "pateldhairya2412@gmail.com",
  phone: "+91 9737250777",
  githubUrl: "https://github.com/djpatel20",
  linkedinUrl: "https://linkedin.com/in/dhairya-patel-9a91a1180",
  resumeUrl: "/resume.pdf",
  aboutBullets: [
    "I'm a Full-Stack Software Engineer based in Ahmedabad, building practical products at the intersection of modern web architecture and applied AI — from enterprise ERP migrations to real-time RBAC platforms and AI-powered tools.",
    "At my core, I care deeply about clean, maintainable engineering: turning complex legacy systems into fast Next.js and NestJS applications, enforcing strict role-based security, and driving measurable code quality improvements.",
    "I see growth as continuous iteration — shipping real software, learning deeply from production challenges, and refining both craft and systems every day.",
  ],
  nowBuilding: {
    label: "Currently focused on",
    title: "Full-Stack Systems & Applied AI",
    subtitle: "Next.js · TypeScript · NestJS · Gemini AI",
  },
  quote: {
    text: "I was not born with a whole lot of natural talent... but I work hard and I never give up.",
    author: "ROCK LEE",
  },
};

export const EXPERIENCE_GROUPS: ExperienceGroup[] = [
  {
    company: "Sigma Solve Inc.",
    location: "Ahmedabad, India",
    items: [
      {
        id: "sigma-se",
        role: "Software Engineer",
        type: "Full-time",
        period: "01.2024—Present",
        bullets: [
          "Re-architected and migrated a 7-year-old legacy .NET ERP system onto a modern Next.js 14 + NestJS stack, significantly improving performance, maintainability, and scalability.",
          "Developed and shipped core ERP modules including asset management, rental agreements, purchase processing, and operational workflows.",
          "Built and consumed REST APIs in NestJS and Express.js, implementing ACL-based role permissions across modules and UI elements.",
          "Created reusable component libraries with React, Tailwind CSS, and Shadcn/Radix UI to eliminate duplication and unify UI consistency.",
          "Resolved SonarQube-flagged code smells, complexity violations, and duplications — achieving a 30–40% improvement in static code quality metrics.",
          "Built web scraping and automation workflows using Node.js, Playwright, and Express.js, and delivered client-driven enhancements on tight timelines.",
        ],
        tech: [
          "Next.js",
          "React",
          "TypeScript",
          "NestJS",
          "Express.js",
          "MySQL",
          "MongoDB",
          "Playwright",
          "Tailwind CSS",
        ],
      },
    ],
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: "sal-be",
    institution: "Sal College of Engineering (GTU)",
    degree: "Bachelor of Engineering",
    field: "Computer Engineering",
    period: "2022—2025",
    score: "CGPA: 7.09 / 10",
    details: [
      "Graduated in April 2025 with a Bachelor of Engineering in Computer Engineering from Gujarat Technological University (GTU), Ahmedabad.",
      "Focused on software engineering, database management systems, web technologies, and full-stack application development while working professionally.",
    ],
  },
  {
    id: "rcti-diploma",
    institution: "R.C. Technical Institute (GTU)",
    degree: "Diploma",
    field: "Computer Engineering",
    period: "2019—2022",
    score: "Score: 8.24 / 10",
    details: [
      "Completed Diploma in Computer Engineering in May 2022 with 8.24 / 10 score.",
      "Built strong foundations in data structures, C/C++, Java, relational databases, and web development.",
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Microsoft Azure Fundamentals & AI Fundamentals",
    issuer: "Microsoft Learn",
    category: "Cloud & AI",
  },
  {
    title: "Store, Process, and Manage Data on Google Cloud",
    issuer: "Google Cloud Skill Boost",
    category: "Cloud",
  },
  {
    title: "Object-Oriented Programming in Java Specialization",
    issuer: "Udemy",
    category: "Programming",
  },
  {
    title: "C, C++ and Basic Java Programming",
    issuer: "C-DAC, Pune",
    category: "Foundations",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "actowiz-task-management-system",
    title: "Actowiz Task Management System",
    date: "11.2026",
    description:
      "Production-grade RBAC CRM task management platform featuring atomic MongoDB workflow transitions, optimistic concurrency control, real-time Socket.IO alerts, Kanban DnD, CSV export, and Docker.",
    tech: ["TypeScript", "React", "Node.js", "Express", "MongoDB", "Socket.IO", "Docker"],
    githubUrl: "https://github.com/djpatel20/actowiz-task-management-system",
    category: "Full-Stack",
    accentFrom: "#18181b",
    accentTo: "#27272a",
    featured: true,
  },
  {
    slug: "ai-contract-risk-analyzer",
    title: "AI Contract Risk Analyzer",
    date: "12.2026",
    description:
      "AI-assisted contract review platform for identifying, categorizing, and explaining potential legal and business risks with authenticated workflows and Prisma persistence.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "NextAuth"],
    liveUrl: "https://ai-contract-risk-analyzer-ten.vercel.app",
    githubUrl: "https://github.com/djpatel20/ai-contract-risk-analyzer",
    category: "AI",
    accentFrom: "#0f172a",
    accentTo: "#1e293b",
    featured: true,
  },
  {
    slug: "twintell",
    title: "twintell",
    date: "12.2026",
    description:
      "B2B social network and business directory connecting manufacturers, suppliers, and verified buyers with wholesale product catalogues, feeds, and quotation inquiries.",
    tech: ["TypeScript", "React", "Node.js", "Express", "RBAC"],
    liveUrl: "https://twintell.vercel.app",
    githubUrl: "https://github.com/djpatel20/twintell",
    category: "Full-Stack",
    accentFrom: "#172554",
    accentTo: "#1e1b4b",
    featured: true,
  },
  {
    slug: "renly-ai",
    title: "Renly AI",
    date: "07.2026",
    description:
      "AI-powered image generation and editing suite built with Next.js and Google Gemini AI — supporting text-to-image, mask editing, virtual try-on, logo & sticker generation.",
    tech: ["Next.js", "TypeScript", "Gemini AI", "Prisma", "Tailwind CSS"],
    githubUrl: "https://github.com/djpatel20/renly-ai",
    category: "AI",
    accentFrom: "#2e1065",
    accentTo: "#1e1b4b",
    featured: true,
  },
  {
    slug: "suppli-group-website",
    title: "Suppli Group Website",
    date: "01.2027",
    description:
      "Production corporate website for Suppli Group built with React 19, React Router 7, GSAP animations, Lenis smooth scroll, and automated SEO page generation.",
    tech: ["React 19", "Vite", "React Router 7", "GSAP", "Lenis"],
    liveUrl: "https://suppli-group-website.vercel.app",
    githubUrl: "https://github.com/djpatel20/suppli-group-website",
    category: "Frontend",
    accentFrom: "#1c1917",
    accentTo: "#292524",
  },
  {
    slug: "suppli-tetris-motion",
    title: "Suppli Tetris Motion",
    date: "12.2026",
    description:
      "Motion-first, Tetris-inspired interactive homepage concept engineered with Vite, TypeScript, vanilla DOM manipulation, and GSAP ScrollTrigger.",
    tech: ["TypeScript", "Vite", "GSAP", "ScrollTrigger"],
    liveUrl: "https://suppli-tetris-motion.vercel.app",
    githubUrl: "https://github.com/djpatel20/suppli-tetris-motion",
    category: "Frontend",
    accentFrom: "#09090b",
    accentTo: "#27272a",
  },
  {
    slug: "bloome-by-her",
    title: "Bloome by Her",
    date: "08.2026",
    description:
      "Full-stack web application pairing a modern React + TypeScript frontend with a structured Node.js backend API and clean editorial storefront experience.",
    tech: ["TypeScript", "React", "Vite", "Node.js", "Express"],
    liveUrl: "https://bloome-by-her.vercel.app",
    githubUrl: "https://github.com/djpatel20/Bloome-by-her",
    category: "Full-Stack",
    accentFrom: "#3b0764",
    accentTo: "#1f1f22",
  },
  {
    slug: "recursive-hierarchical-checklist",
    title: "Recursive Hierarchical Checklist",
    date: "11.2026",
    description:
      "Interactive hierarchical checklist supporting arbitrarily nested recursive task trees, parent-child state propagation, and clean TypeScript state modeling.",
    tech: ["TypeScript", "React", "Vite", "CSS"],
    githubUrl: "https://github.com/djpatel20/Recursive-Hierarchical-Checklist",
    category: "Frontend",
    accentFrom: "#14532d",
    accentTo: "#052e16",
  },
  {
    slug: "therootdeep-proj",
    title: "TheRootDeep App",
    date: "04.2026",
    description:
      "Component-driven React + Vite web application for RootDeep with responsive layouts and modern frontend tooling.",
    tech: ["JavaScript", "React", "Vite", "ESLint"],
    githubUrl: "https://github.com/djpatel20/theRootDeep_Proj",
    category: "Frontend",
    accentFrom: "#0c4a6e",
    accentTo: "#082f49",
  },
  {
    slug: "rootdeep",
    title: "RootDeep Landing",
    date: "03.2026",
    description:
      "Clean semantic HTML and CSS web experience for RootDeep, deployed on Vercel.",
    tech: ["HTML", "CSS", "Vercel"],
    liveUrl: "https://root-deep.vercel.app",
    githubUrl: "https://github.com/djpatel20/rootDeep",
    category: "Frontend",
    accentFrom: "#1e293b",
    accentTo: "#0f172a",
  },
  {
    slug: "portfolio-v1",
    title: "Portfolio v1",
    date: "07.2026",
    description:
      "Recruiter-focused developer portfolio built with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, and Shadcn/UI.",
    tech: ["Next.js 15", "TypeScript", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com/djpatel20/Portfolio",
    category: "Frontend",
    accentFrom: "#18181b",
    accentTo: "#09090b",
  },
  {
    slug: "ecom-react",
    title: "E-Com React Storefront",
    date: "03.2025",
    description:
      "Full-featured e-commerce practice storefront built with React and modern ecosystem libraries for cart, filtering, and product browsing.",
    tech: ["JavaScript", "React", "Vite"],
    githubUrl: "https://github.com/djpatel20/ecom-react",
    category: "Frontend",
    accentFrom: "#3f3f46",
    accentTo: "#18181b",
  },
  {
    slug: "pokemon-project",
    title: "Pokédex Explorer",
    date: "02.2025",
    description:
      "Interactive Pokédex app fetching live data from PokéAPI and displaying stats, types, and abilities in a responsive card grid.",
    tech: ["JavaScript", "React", "Vite", "PokéAPI"],
    githubUrl: "https://github.com/djpatel20/Pokemon_Project",
    category: "Frontend",
    accentFrom: "#7f1d1d",
    accentTo: "#450a0a",
  },
  {
    slug: "to-do-list",
    title: "To-Do CRUD App",
    date: "02.2025",
    description:
      "Clean task management application with full CRUD operations built with React and Vite.",
    tech: ["JavaScript", "React", "Vite"],
    githubUrl: "https://github.com/djpatel20/To_Do-List",
    category: "Frontend",
    accentFrom: "#1f2937",
    accentTo: "#111827",
  },
];
