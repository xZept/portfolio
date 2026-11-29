export type ExperienceId = "sbl-news" | "suhaycore" | "dan" | "fitquest";

export type SkillCategoryName =
  | "Languages & Core"
  | "Frameworks & Web"
  | "Data & Infrastructure"
  | "Engineering Practices";

export interface ProfileSummary {
  fullName: string;
  headline: string;
  coreStackSubheadline: string;
  heroBadge: string;
  summaryBio: string;
  aboutNarrative: string[];
  profilePhotoPath: string;
  email: string;
  phone: string;
  location: string;
  linkedInUrl: string;
  githubUrl: string;
}

export interface CaseStudyDetail {
  problemSummary: string;
  architectureHighlights: string[];
  securityAndData: string[];
  deliveryStatus: string;
}

export type BentoColSpan =
  | "lg:col-span-12"
  | "lg:col-span-8"
  | "lg:col-span-7"
  | "lg:col-span-6"
  | "lg:col-span-5"
  | "lg:col-span-4";

export type BentoRowSpan = "lg:row-span-1" | "lg:row-span-2";

export type BentoCardLayout = "horizontal-split" | "vertical-stack";

export interface ExperienceBentoLayout {
  /** Explicit desktop column span class in the 12-column Bento Grid */
  colSpan: BentoColSpan;
  /** Explicit desktop row span class in the 12-column Bento Grid */
  rowSpan: BentoRowSpan;
  /** Whether the entry is highlighted as a featured flagship deliverable */
  isFeatured: boolean;
  /** Internal card geometry on desktop viewports */
  cardLayout: BentoCardLayout;
  /** Responsive Next/Image sizes hint matching the Bento cell width */
  imageSizes: string;
}

export interface ExperienceEntry {
  id: ExperienceId;
  title: string;
  role: string;
  organization: string;
  dateRange: string;
  location: string;
  statusBadge: "In UAT" | "Shipped" | "Android";
  previewImage: string;
  isAnimatedGif: boolean;
  impactBullets: string[];
  techTags: string[];
  caseStudy: CaseStudyDetail;
  askAiPrompt: string;
  bento: ExperienceBentoLayout;
  liveUrl?: string;
  githubUrl?: string;
}

export interface MilestoneItem {
  id: string;
  dateLabel: string;
  title: string;
  description: string;
}

export interface SkillNode {
  id: string;
  label: string;
  pillMatchLabels: string[];
  category: SkillCategoryName;
  resumeUsageSummary: string;
  relatedExperienceIds: ExperienceId[];
}

export interface SkillCategoryGroup {
  category: SkillCategoryName;
  items: string[];
}

export interface EducationRecord {
  institution: string;
  degree: string;
  period: string;
  location: string;
  logoPath: string;
}

export interface CertificationRecord {
  id: string;
  title: string;
  issuerBadge: "Certiport / Pearson VUE" | "Cisco";
  year: string;
  primaryLogo: string;
  coBrandLogo: string | null;
}

export interface NavSectionItem {
  id: "experience" | "about" | "skills" | "education" | "certifications" | "contact";
  label: string;
  href: string;
}

export const NAV_SECTIONS: NavSectionItem[] = [
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "education", label: "Education", href: "#education" },
  { id: "certifications", label: "Certifications", href: "#certifications" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const PROFILE_SUMMARY: ProfileSummary = {
  fullName: "Allen James Laxamana",
  headline: "Full-Stack & AI Engineer",
  coreStackSubheadline: "C# / .NET 10 • Next.js / TypeScript • Python / FastAPI / Gemini RAG • Kotlin",
  heroBadge: "Full-Stack & AI",
  summaryBio:
    "Computer Science graduate (BPSU, 2026) building production-grade systems across .NET 10 / Blazor, Next.js 15 / React 19 / TypeScript, Python / FastAPI / Google Gemini RAG pipelines, and Kotlin / Android. Shipped SBL News, SuhayCore, DACON's enterprise DAN RAG assistant, and FitQuest.",
  aboutNarrative: [
    "Starting from my Bachelor of Science in Computer Science foundation at Bataan Peninsula State University (BPSU) in Balanga, Bataan (2022–2026), I focused on turning systems design and relational database theory into working software across multiple stacks. In 2025, I built FitQuest in Kotlin with Room Database and the FoodData Central REST API to expand local nutrition tracking to millions of verified food records while improving offline access.",
    "In February 2026, I joined DACON Corporation in Makati City as a Systems Developer Intern, where I built and deployed a secure Python/FastAPI backend on Render connected to Supabase PostgreSQL with automated pg_cron 30-day data archival, created a custom authenticated HTML/CSS/JS/Jinja2 real-time chat monitoring dashboard from scratch, and engineered DAN—an end-to-end RAG AI chatbot using Google Gemini, LangChain, and Botpress.",
    "Since March 2026, I have served as a Full-Stack Web Developer Intern (Project-Based) for Orani Suhay Foundation, Inc., independently designing and developing SuhayCore with C# (.NET 10), Blazor (MudBlazor), and PostgreSQL—complete with RBAC, document verification, an interactive calendar, notifications, and Render staging deployment in staff User Acceptance Testing (UAT).",
    "In 2026, I also shipped SBL News, an AI-powered sports-science research hub combining a Next.js 15, React 19, TypeScript, and Tailwind CSS v4 frontend with an automated daily Python ingestion pipeline (GitHub Actions, httpx, feedparser, Pydantic, Google Gemini API), Supabase pgvector hybrid search, and multi-provider LLM failover.",
  ],
  profilePhotoPath: "/images/others/my-photo.png",
  email: "allenjames.laxamana@gmail.com",
  phone: "+63 945-322-7669",
  location: "Balanga, Bataan",
  linkedInUrl: "https://www.linkedin.com/in/allen-james-laxamana-0673473a5/",
  githubUrl: process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/xZept",
};

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    id: "sbl-news",
    title: "SBL News — AI-Powered Sports-Science Research Hub",
    role: "Full-Stack & AI Engineer (Project)",
    organization: "SBL News · Next.js 15, Python & Gemini RAG",
    dateRange: "2026",
    location: "Vercel / Supabase",
    statusBadge: "Shipped",
    previewImage: "/images/projects/sblnews.png",
    isAnimatedGif: false,
    liveUrl: "https://sbl-news.vercel.app/",
    githubUrl: "https://github.com/xZept/SBLNews",
    impactBullets: [
      "Built an automated daily Python ingestion pipeline (GitHub Actions, httpx, feedparser, Pydantic, Google Gemini API) extracting structured study metadata and deterministic evidence scores.",
      "Engineered hybrid keyword and pgvector semantic search with multi-provider LLM failover, response caching, and quota enforcement in Supabase PostgreSQL.",
      "Shipped a full-stack Next.js 15, React 19, TypeScript, and Tailwind CSS v4 research hub with Radix UI, Zod validation, and Vitest / pytest test suites.",
    ],
    techTags: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Radix UI",
      "Zod",
      "Python",
      "Google Gemini API",
      "Pydantic",
      "Supabase",
      "PostgreSQL / pgvector",
      "Vitest / pytest",
      "GitHub Actions",
    ],
    caseStudy: {
      problemSummary:
        "Sports-science practitioners and athletes struggle to track peer-reviewed studies across fragmented journals and evaluate methodological quality quickly without manual synthesis.",
      architectureHighlights: [
        "Automated daily Python ingestion pipeline orchestrated via GitHub Actions using httpx, feedparser, Pydantic, and Google Gemini API to extract structured study metadata and deterministic evidence scores.",
        "Full-stack Next.js 15 (App Router), React 19, TypeScript, and Tailwind CSS v4 interface with Radix UI primitives and Zod runtime validation.",
        "Multi-provider LLM failover client with response caching and quota enforcement to keep AI-assisted synthesis resilient.",
      ],
      securityAndData: [
        "Supabase PostgreSQL + pgvector powering hybrid keyword and semantic vector search over indexed research abstracts.",
        "Automated regression coverage across TypeScript (Vitest) and Python ingestion/validation logic (pytest).",
      ],
      deliveryStatus:
        "Shipped and live on Vercel (sbl-news.vercel.app) with open-source repository on GitHub.",
    },
    askAiPrompt:
      "How does SBL News implement its daily Python ingestion pipeline, hybrid pgvector search, and Next.js 15 frontend?",
    bento: {
      colSpan: "lg:col-span-7",
      rowSpan: "lg:row-span-1",
      isFeatured: true,
      cardLayout: "vertical-stack",
      imageSizes: "(max-width: 1024px) 100vw, 640px",
    },
  },
  {
    id: "suhaycore",
    title: "SuhayCore",
    role: "Full-Stack Web Developer Intern (Project-Based)",
    organization: "Orani Suhay Foundation, Inc.",
    dateRange: "March 2026 - Present",
    location: "Remote",
    statusBadge: "In UAT",
    previewImage: "/images/projects/suhaycore.png",
    isAnimatedGif: false,
    impactBullets: [
      "Independently designed and developed SuhayCore, a full-stack web application using C# (.NET 10), Blazor (MudBlazor), and PostgreSQL to centralize scholarship workflows and departmental activity tracking.",
      "Built key modules, including an administrative dashboard, secure document upload and verification, an interactive calendar, and a notification system.",
      "Implemented Role-Based Access Control (RBAC) and server-side validation to strengthen application security and data integrity.",
      "Deployed a staging environment on Render for staff User Acceptance Testing (UAT) and prepared deployment configurations and technical documentation for handover to on-premises production servers.",
      "Completed core development; the application is currently undergoing UAT before production deployment.",
    ],
    techTags: ["C#", ".NET 10", "Blazor", "MudBlazor", "PostgreSQL", "RBAC", "Render"],
    caseStudy: {
      problemSummary:
        "Orani Suhay Foundation, Inc. needed a unified internal web platform to centralize scholarship workflows and departmental activity tracking with strict staff authorization and verifiable documentation.",
      architectureHighlights: [
        "Full-stack architecture built independently with C# (.NET 10), ASP.NET Core, and Blazor (MudBlazor) UI components.",
        "Core modules include an administrative dashboard, secure document upload and verification workflow, interactive activity calendar, and notification system.",
        "Prepared deployment configurations and technical handover documentation for transition to on-premises production servers.",
      ],
      securityAndData: [
        "Relational PostgreSQL database backing scholarship records, verification workflows, and departmental tracking.",
        "Role-Based Access Control (RBAC) paired with server-side validation to protect sensitive applicant documents and data integrity.",
      ],
      deliveryStatus:
        "Core development completed; deployed to a Render staging environment and currently undergoing staff User Acceptance Testing (UAT) prior to on-premises production rollout.",
    },
    askAiPrompt:
      "Tell me about Allen's architecture, security controls, and delivery status for SuhayCore at Orani Suhay Foundation.",
    bento: {
      colSpan: "lg:col-span-5",
      rowSpan: "lg:row-span-1",
      isFeatured: true,
      cardLayout: "vertical-stack",
      imageSizes: "(max-width: 1024px) 100vw, 460px",
    },
  },
  {
    id: "dan",
    title: "DAN (Enterprise RAG AI)",
    role: "Systems Developer Intern",
    organization: "DACON Corporation",
    dateRange: "February 2026 – March 2026",
    location: "Makati City, Metro Manila",
    statusBadge: "Shipped",
    previewImage: "/images/projects/dan.png",
    isAnimatedGif: false,
    impactBullets: [
      "Built and deployed a secure Python/FastAPI backend on Render, connected to a Supabase (PostgreSQL) database with automated pg_cron 30-day data archival.",
      "Developed a custom, authenticated web dashboard (HTML/CSS/JS/Jinja2) from scratch for real-time chat monitoring.",
      "Engineered an end-to-end RAG AI chatbot querying internal corporate policies using Google Gemini, LangChain, and Botpress.",
      "Delivered tech stack architecture recommendations for modernizing the company's Plantation Management System and Client Enrollment processes.",
    ],
    techTags: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Supabase",
      "pg_cron",
      "HTML/CSS/JS",
      "Jinja2",
      "Google Gemini",
      "LangChain",
      "Botpress",
      "Render",
    ],
    caseStudy: {
      problemSummary:
        "DACON Corporation needed an enterprise Retrieval-Augmented Generation (RAG) assistant capable of querying internal corporate policies accurately, backed by real-time operational monitoring and automated log retention.",
      architectureHighlights: [
        "Engineered an end-to-end RAG AI chatbot integrating Google Gemini, LangChain, and Botpress for policy question answering.",
        "Built and deployed a Python/FastAPI backend service on Render alongside a custom authenticated HTML/CSS/JS/Jinja2 dashboard for real-time chat monitoring.",
        "Delivered tech stack architecture recommendations to modernize DACON's Plantation Management System and Client Enrollment processes.",
      ],
      securityAndData: [
        "Connected FastAPI to a Supabase (PostgreSQL) database with authenticated monitoring access.",
        "Configured automated pg_cron 30-day data archival jobs for database lifecycle management.",
      ],
      deliveryStatus:
        "Shipped during the February 2026 – March 2026 Systems Developer Internship in Makati City, Metro Manila.",
    },
    askAiPrompt:
      "How did Allen engineer the DAN RAG AI chatbot, FastAPI backend, and monitoring dashboard at DACON Corporation?",
    bento: {
      colSpan: "lg:col-span-5",
      rowSpan: "lg:row-span-1",
      isFeatured: true,
      cardLayout: "vertical-stack",
      imageSizes: "(max-width: 1024px) 100vw, 460px",
    },
  },
  {
    id: "fitquest",
    title: "FitQuest",
    role: "Android Developer (Project)",
    organization: "FitQuest — Kotlin, Room Database, Git, RESTful API",
    dateRange: "2025",
    location: "Balanga, Bataan",
    statusBadge: "Android",
    previewImage: "/images/projects/fitquest.gif",
    isAnimatedGif: true,
    impactBullets: [
      "Integrated the FoodData Central REST API into an Android application and implemented structured API parsing in Kotlin, expanding the local dataset to millions of verified food records.",
      "Used Room Database for local persistence to reduce redundant API calls and improve offline access.",
    ],
    techTags: ["Kotlin", "Room Database", "Git", "RESTful API", "FoodData Central API"],
    caseStudy: {
      problemSummary:
        "Mobile fitness and nutrition workflows require fast access to verified nutritional data without forcing repetitive network fetches or failing when offline.",
      architectureHighlights: [
        "Built native Android application features in Kotlin with structured REST API response parsing against the FoodData Central REST API.",
        "Version-controlled iterative mobile development cleanly with Git.",
      ],
      securityAndData: [
        "Implemented Android Room Database (SQLite persistence layer) to cache verified food records locally, cutting redundant API calls and strengthening offline usability.",
      ],
      deliveryStatus:
        "Completed in 2025, demonstrating mobile REST integration and offline-first relational persistence.",
    },
    askAiPrompt:
      "What did Allen build in FitQuest using Kotlin, Room Database, and the FoodData Central REST API?",
    bento: {
      colSpan: "lg:col-span-7",
      rowSpan: "lg:row-span-1",
      isFeatured: false,
      cardLayout: "vertical-stack",
      imageSizes: "(max-width: 1024px) 100vw, 640px",
    },
  },
];

export const MILESTONE_ITEMS: MilestoneItem[] = [
  {
    id: "milestone-fitquest-2025",
    dateLabel: "2025",
    title: "FitQuest",
    description:
      "Integrated the FoodData Central REST API in Kotlin and implemented Room Database persistence to unlock millions of verified food records with offline access.",
  },
  {
    id: "milestone-dacon-feb-2026",
    dateLabel: "Feb 2026",
    title: "DACON Systems Internship",
    description:
      "Built and deployed a Python/FastAPI backend on Render with Supabase PostgreSQL (pg_cron 30-day archival), a Jinja2 real-time monitoring dashboard, and the DAN Gemini/LangChain/Botpress RAG AI chatbot.",
  },
  {
    id: "milestone-suhaycore-mar-2026",
    dateLabel: "Mar 2026",
    title: "SuhayCore .NET 10 Lead",
    description:
      "Independently designed and built SuhayCore with C# (.NET 10), Blazor (MudBlazor), PostgreSQL, and RBAC for Orani Suhay Foundation, Inc., advancing to staff UAT on Render.",
  },
  {
    id: "milestone-bpsu-grad-2026",
    dateLabel: "2026",
    title: "BS Computer Science Grad",
    description:
      "Completing Bachelor of Science in Computer Science (2022–2026) at Bataan Peninsula State University (BPSU) in Balanga, Bataan.",
  },
  {
    id: "milestone-sbl-news-2026",
    dateLabel: "2026",
    title: "SBL News Research Hub",
    description:
      "Architected an AI-powered sports-science research hub with Next.js 15, React 19, TypeScript, Tailwind CSS v4, Supabase pgvector hybrid search, and an automated daily Python + Google Gemini ingestion pipeline.",
  },
];

export const SKILL_NODES: SkillNode[] = [
  {
    id: "csharp",
    label: "C#",
    pillMatchLabels: ["C#"],
    category: "Languages & Core",
    resumeUsageSummary:
      "Core backend and full-stack language used to independently build SuhayCore on .NET 10 for Orani Suhay Foundation, Inc.",
    relatedExperienceIds: ["suhaycore"],
  },
  {
    id: "typescript",
    label: "TypeScript",
    pillMatchLabels: ["TypeScript", "Zod"],
    category: "Languages & Core",
    resumeUsageSummary:
      "End-to-end static typing and Zod runtime schema validation across SBL News (Next.js 15 / React 19) and portfolio interfaces.",
    relatedExperienceIds: ["sbl-news"],
  },
  {
    id: "sql",
    label: "SQL",
    pillMatchLabels: ["SQL"],
    category: "Languages & Core",
    resumeUsageSummary:
      "Used across PostgreSQL, pgvector, Supabase, and SQLite/Room for relational schema design, hybrid search, RBAC queries, and pg_cron archival.",
    relatedExperienceIds: ["sbl-news", "suhaycore", "dan", "fitquest"],
  },
  {
    id: "javascript",
    label: "JavaScript",
    pillMatchLabels: ["JavaScript"],
    category: "Languages & Core",
    resumeUsageSummary:
      "Used to build DACON's custom real-time chat monitoring dashboard and modern React/Next.js web interfaces; certified IT Specialist in JavaScript (2026).",
    relatedExperienceIds: ["sbl-news", "dan"],
  },
  {
    id: "html-css",
    label: "HTML/CSS",
    pillMatchLabels: ["HTML/CSS"],
    category: "Languages & Core",
    resumeUsageSummary:
      "Used for DACON's authenticated Jinja2 web dashboard UI and semantic web layouts; certified IT Specialist in HTML & CSS (2024).",
    relatedExperienceIds: ["sbl-news", "dan"],
  },
  {
    id: "python",
    label: "Python",
    pillMatchLabels: ["Python", "Pydantic"],
    category: "Languages & Core",
    resumeUsageSummary:
      "Powered SBL News's daily automated ingestion pipeline (httpx, feedparser, Pydantic, Gemini) and DACON Corporation's FastAPI + LangChain RAG backend.",
    relatedExperienceIds: ["sbl-news", "dan"],
  },
  {
    id: "java",
    label: "Java",
    pillMatchLabels: ["Java"],
    category: "Languages & Core",
    resumeUsageSummary:
      "Core object-oriented programming language listed under Allen's Languages & Core foundation from BS Computer Science.",
    relatedExperienceIds: [],
  },
  {
    id: "kotlin",
    label: "Kotlin",
    pillMatchLabels: ["Kotlin", "Android (Kotlin, Room)"],
    category: "Languages & Core",
    resumeUsageSummary:
      "Used to implement structured FoodData Central REST API parsing and Room persistence in the FitQuest Android app (2025).",
    relatedExperienceIds: ["fitquest"],
  },
  {
    id: "nextjs-react",
    label: "Next.js / React",
    pillMatchLabels: ["Next.js 15", "React 19"],
    category: "Frameworks & Web",
    resumeUsageSummary:
      "Built the full-stack SBL News sports-science research hub using Next.js 15 App Router and React 19.",
    relatedExperienceIds: ["sbl-news"],
  },
  {
    id: "tailwind-css",
    label: "Tailwind CSS",
    pillMatchLabels: ["Tailwind CSS v4", "Radix UI"],
    category: "Frameworks & Web",
    resumeUsageSummary:
      "Styled accessible, responsive interfaces with Tailwind CSS v4 and Radix UI primitives in SBL News.",
    relatedExperienceIds: ["sbl-news"],
  },
  {
    id: "gemini-rag",
    label: "Gemini AI & RAG",
    pillMatchLabels: ["Google Gemini API"],
    category: "Frameworks & Web",
    resumeUsageSummary:
      "Engineered structured LLM extraction, multi-provider failover, and pgvector / LangChain RAG pipelines in SBL News and DACON's DAN.",
    relatedExperienceIds: ["sbl-news", "dan"],
  },
  {
    id: "aspnet-core",
    label: "ASP.NET Core",
    pillMatchLabels: ["ASP.NET Core"],
    category: "Frameworks & Web",
    resumeUsageSummary:
      "Backend web framework foundation alongside C# (.NET 10) and server-side validation in SuhayCore.",
    relatedExperienceIds: ["suhaycore"],
  },
  {
    id: "blazor-mudblazor",
    label: "Blazor / MudBlazor",
    pillMatchLabels: ["Blazor (MudBlazor)"],
    category: "Frameworks & Web",
    resumeUsageSummary:
      "Built SuhayCore's full-stack administrative dashboard, document verification views, interactive calendar, and notifications.",
    relatedExperienceIds: ["suhaycore"],
  },
  {
    id: "fastapi",
    label: "FastAPI",
    pillMatchLabels: ["FastAPI"],
    category: "Frameworks & Web",
    resumeUsageSummary:
      "Built and deployed DACON Corporation's secure Python/FastAPI backend API on Render connected to Supabase.",
    relatedExperienceIds: ["dan"],
  },
  {
    id: "jinja2",
    label: "Jinja2",
    pillMatchLabels: ["Jinja2"],
    category: "Frameworks & Web",
    resumeUsageSummary:
      "Templated DACON's custom, authenticated real-time chat monitoring web dashboard from scratch.",
    relatedExperienceIds: ["dan"],
  },
  {
    id: "rest-apis",
    label: "REST APIs",
    pillMatchLabels: ["REST APIs"],
    category: "Frameworks & Web",
    resumeUsageSummary:
      "Designed and integrated REST endpoints across SBL News (Next.js/Python), FastAPI (DACON), and FoodData Central (FitQuest).",
    relatedExperienceIds: ["sbl-news", "dan", "fitquest"],
  },
  {
    id: "android-room",
    label: "Android / Room",
    pillMatchLabels: ["Android (Kotlin, Room)"],
    category: "Frameworks & Web",
    resumeUsageSummary:
      "Implemented Android Room Database local persistence in FitQuest to reduce redundant API calls and support offline access.",
    relatedExperienceIds: ["fitquest"],
  },
  {
    id: "postgresql",
    label: "PostgreSQL",
    pillMatchLabels: ["PostgreSQL", "PostgreSQL / pgvector", "pgvector"],
    category: "Data & Infrastructure",
    resumeUsageSummary:
      "Primary relational and vector database for SBL News (pgvector hybrid search), SuhayCore (Orani Suhay Foundation), and DAN (DACON).",
    relatedExperienceIds: ["sbl-news", "suhaycore", "dan"],
  },
  {
    id: "supabase",
    label: "Supabase",
    pillMatchLabels: ["Supabase"],
    category: "Data & Infrastructure",
    resumeUsageSummary:
      "Hosted PostgreSQL + pgvector backend powering SBL News semantic search and DACON Corporation's FastAPI + pg_cron archival pipeline.",
    relatedExperienceIds: ["sbl-news", "dan"],
  },
  {
    id: "sqlite",
    label: "SQLite",
    pillMatchLabels: ["SQLite"],
    category: "Data & Infrastructure",
    resumeUsageSummary:
      "Embedded relational storage powering Room Database offline nutrition caching in FitQuest.",
    relatedExperienceIds: ["fitquest"],
  },
  {
    id: "pg-cron",
    label: "pg_cron",
    pillMatchLabels: ["pg_cron"],
    category: "Data & Infrastructure",
    resumeUsageSummary:
      "Configured automated pg_cron 30-day data archival jobs inside DACON Corporation's Supabase PostgreSQL database.",
    relatedExperienceIds: ["dan"],
  },
  {
    id: "render",
    label: "Render",
    pillMatchLabels: ["Render"],
    category: "Data & Infrastructure",
    resumeUsageSummary:
      "Cloud deployment platform for both SuhayCore's staff UAT staging environment and DACON's FastAPI backend.",
    relatedExperienceIds: ["suhaycore", "dan"],
  },
  {
    id: "git",
    label: "Git",
    pillMatchLabels: ["Git", "GitHub Actions"],
    category: "Data & Infrastructure",
    resumeUsageSummary:
      "Version control and GitHub Actions CI/CD + scheduled daily ingestion workflows across SBL News, SuhayCore, DACON, and FitQuest.",
    relatedExperienceIds: ["sbl-news", "suhaycore", "dan", "fitquest"],
  },
  {
    id: "linux",
    label: "Linux",
    pillMatchLabels: ["Linux"],
    category: "Data & Infrastructure",
    resumeUsageSummary:
      "Server and environment administration experience supporting cloud deployments and on-premises handover documentation.",
    relatedExperienceIds: ["suhaycore", "dan"],
  },
  {
    id: "rbac",
    label: "RBAC",
    pillMatchLabels: ["Role-Based Access Control (RBAC)"],
    category: "Engineering Practices",
    resumeUsageSummary:
      "Implemented Role-Based Access Control (RBAC) and server-side validation in SuhayCore to safeguard scholarship data.",
    relatedExperienceIds: ["suhaycore"],
  },
  {
    id: "sdlc",
    label: "SDLC",
    pillMatchLabels: [
      "SDLC",
      "Modified Waterfall",
      "UAT",
      "Requirement Analysis",
      "Relational DB Design",
      "Vitest / pytest",
    ],
    category: "Engineering Practices",
    resumeUsageSummary:
      "Applied end-to-end SDLC, automated Vitest / pytest regression testing, Modified Waterfall, Requirement Analysis, Relational DB Design, and UAT handover across SBL News and SuhayCore.",
    relatedExperienceIds: ["sbl-news", "suhaycore", "dan"],
  },
];

export const SKILL_CATEGORIES: SkillCategoryGroup[] = [
  {
    category: "Languages & Core",
    items: ["C#", "TypeScript", "SQL", "JavaScript", "HTML/CSS", "Python", "Java", "Kotlin"],
  },
  {
    category: "Frameworks & Web",
    items: [
      "Next.js 15",
      "React 19",
      "Tailwind CSS v4",
      "Radix UI",
      "Zod",
      "Pydantic",
      "Google Gemini API",
      "ASP.NET Core",
      "Blazor (MudBlazor)",
      "FastAPI",
      "Jinja2",
      "REST APIs",
      "Android (Kotlin, Room)",
    ],
  },
  {
    category: "Data & Infrastructure",
    items: ["PostgreSQL", "pgvector", "Supabase", "SQLite", "pg_cron", "Render", "Git", "GitHub Actions", "Linux"],
  },
  {
    category: "Engineering Practices",
    items: [
      "SDLC",
      "Vitest / pytest",
      "Modified Waterfall",
      "Role-Based Access Control (RBAC)",
      "UAT",
      "Requirement Analysis",
      "Relational DB Design",
    ],
  },
];

export const EDUCATION_RECORD: EducationRecord = {
  institution: "Bataan Peninsula State University (BPSU)",
  degree: "Bachelor of Science in Computer Science",
  period: "2022 – 2026",
  location: "Balanga, Bataan",
  logoPath: "/images/others/bataan-peninsula-state-university.png",
};

export const CERTIFICATION_RECORDS: CertificationRecord[] = [
  {
    id: "it-specialist-js",
    title: "IT Specialist in JavaScript",
    issuerBadge: "Certiport / Pearson VUE",
    year: "2026",
    primaryLogo: "/images/certifications/pearson.png",
    coBrandLogo: "/images/certifications/microsoft.png",
  },
  {
    id: "it-specialist-cybersecurity",
    title: "IT Specialist in Cybersecurity",
    issuerBadge: "Certiport / Pearson VUE",
    year: "2025",
    primaryLogo: "/images/certifications/pearson.png",
    coBrandLogo: "/images/certifications/microsoft.png",
  },
  {
    id: "it-specialist-html-css",
    title: "IT Specialist in HTML & CSS",
    issuerBadge: "Certiport / Pearson VUE",
    year: "2024",
    primaryLogo: "/images/certifications/pearson.png",
    coBrandLogo: "/images/certifications/microsoft.png",
  },
  {
    id: "it-specialist-software-dev",
    title: "IT Specialist in Software Development",
    issuerBadge: "Certiport / Pearson VUE",
    year: "2024",
    primaryLogo: "/images/certifications/pearson.png",
    coBrandLogo: "/images/certifications/microsoft.png",
  },
  {
    id: "cisco-cyber-threat-mgmt",
    title: "Cisco Cyber Threat Management",
    issuerBadge: "Cisco",
    year: "2025",
    primaryLogo: "/images/certifications/cisco.png",
    coBrandLogo: null,
  },
];

export function findSkillNodeForPill(pillLabel: string): SkillNode | undefined {
  const normalized = pillLabel.trim().toLowerCase();
  return SKILL_NODES.find(
    (node) =>
      node.label.toLowerCase() === normalized ||
      node.pillMatchLabels.some((match) => match.toLowerCase() === normalized),
  );
}
