import aiTracker from "@/public/ai_tracker.png"
import classPilot from "@/public/classpilot.png"
import socShield from "@/public/socshield.png"
import vibeDiligence from "@/public/vibediligence.png"
export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  // {
  //   name: "Services",
  //   hash: "#services",
  // },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;



// export const experiencesData = [
//   {
//     title: "Frontend Development",
//     description:
//       "Professional landing pages  or converting from figma design.",
//     icon: React.createElement(LuGraduationCap),
//   },
//   {
//     title: "Full Stack Development",
//     description:
//       "Full stack websites with next js and mern magic.",
//     icon: React.createElement(CgWorkAlt),
//     date: "2019 - 2021",
//   },
//   {
//     title: "Full-Stack Developer",
//     location: "Houston, TX",
//     description:
//       "I'm now a full-stack developer working as a freelancer. My stack includes React, Next.js, TypeScript, Tailwind, Prisma and MongoDB. I'm open to full-time opportunities.",
//     icon: React.createElement(FaReact),
//     date: "2021 - present",
//   },
// ] as const;

export const projectsData = [
  {
    title: "AI Productivity Tracker",
    description:
      "Privacy-first Windows usage analytics platform that categorizes computer time, warns on overuse, forecasts daily limits up to 3 days ahead, and delivers 7/30-day KPIs and K-Means usage clusters.",
    tags: ["Python", "FastAPI", "SQLite", "React", "scikit-learn", "Docker"],
    imageUrl: aiTracker,
    url: "https://github.com/ahmed-hashamm/ai-productivity-tracker",
  },
  {
    title: "VibeDiligence",
    description:
      "AI-powered GitHub due diligence SaaS that audits any repository across 6 codebase dimensions and generates an AI-scored PDF report in under 2 minutes with Paddle payment integration.",
    tags: ["Next.js 14", "OpenAI API", "Supabase", "TypeScript", "PDF Generation"],
    imageUrl: vibeDiligence,
    url: "https://vibediligence.tech",
  },
  {
    title: "Class Pilot",
    description:
      "AI-automated e-classroom platform featuring a RAG pipeline with pgvector similarity search for course-based Q&A, sub-minute LLM assignment grading, and real-time multi-tenant collaboration.",
    tags: ["Next.js 14", "OpenAI API", "Supabase", "pgvector", "RAG"],
    imageUrl: classPilot,
    url: "https://theclasspilot.com",
  },
  {
    title: "SOC Shield",
    description:
      "Threat-blocking Chrome extension and Next.js security dashboard with daily threat feed ingestion into Postgres, RBAC, JWT authentication, API rate limiting, and one-click PDF incident reports.",
    tags: ["Next.js", "PostgreSQL", "RBAC", "JWT", "Chrome Extension"],
    imageUrl: socShield,
    url: "https://github.com/ahmed-hashamm/soc-shield",
  },
] as const;

export const skillsData = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "HTML/CSS",
  "Recharts",
  "Python",
  "FastAPI",
  "Node.js",
  "RESTful APIs",
  "PostgreSQL",
  "SQLite",
  "Supabase",
  "SQL",
  "OpenAI API",
  "RAG",
  "Vector Search",
  "Prompt Engineering",
  "pandas",
  "scikit-learn",
  "JWT & OAuth 2.0",
  "RBAC",
  "API Security",
  "OWASP ZAP",
  "bcrypt",
  "pytest",
  "Docker",
  "Linux",
  "Git & GitHub",
  "GitHub Actions",
] as const;
