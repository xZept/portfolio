# Research & Architectural Decisions: SBL News Cross-Portfolio Integration & Generalist Positioning

**Feature**: `007-sbl-news-integration`  
**Date**: 2026-11-29  
**Status**: Complete (0 unresolved `NEEDS CLARIFICATION` items)

---

## 1. Experience & Projects 12-Column Bento Grid Re-Balancing (`FR-001`, `FR-002`, `FR-003`, `FR-004`, `FR-005`)

- **Decision**:
  - Extend `ExperienceId` in `frontend/src/data/resume.ts` from `"suhaycore" | "dan" | "fitquest"` to `"sbl-news" | "suhaycore" | "dan" | "fitquest"`.
  - Extend `EXPERIENCE_CARD_IDS` in `frontend/src/components/sections/ExperienceSection.tsx` with `sbl-news: "card-project-sbl-news"`.
  - Extend `ExperienceEntry` with optional `liveUrl?: string` and `githubUrl?: string` fields (`FR-003`).
  - Arrange `EXPERIENCE_ENTRIES` in chronological two-row asymmetric pairing on the 12-column desktop Bento Grid (`FR-005`):
    - **Row 1**:
      - `sbl-news`: `colSpan: "lg:col-span-7"`, `rowSpan: "lg:row-span-1"`, `cardLayout: "vertical-stack"`, `isFeatured: true`, `imageSizes: "(max-width: 1024px) 100vw, 640px"`
      - `suhaycore`: `colSpan: "lg:col-span-5"`, `rowSpan: "lg:row-span-1"`, `cardLayout: "vertical-stack"`, `isFeatured: true`, `imageSizes: "(max-width: 1024px) 100vw, 460px"`
    - **Row 2**:
      - `dan`: `colSpan: "lg:col-span-5"`, `rowSpan: "lg:row-span-1"`, `cardLayout: "vertical-stack"`, `isFeatured: true`, `imageSizes: "(max-width: 1024px) 100vw, 460px"`
      - `fitquest`: `colSpan: "lg:col-span-7"`, `rowSpan: "lg:row-span-1"`, `cardLayout: "vertical-stack"`, `isFeatured: false`, `imageSizes: "(max-width: 1024px) 100vw, 640px"`
  - Render outbound action links (`Live Deployment` → `https://sbl-news.vercel.app/` and `GitHub Repo` → `https://github.com/xZept/SBLNews`) in both `ExperienceSection.tsx` and `CaseStudyModal.tsx` **only** when `entry.liveUrl` and/or `entry.githubUrl` are defined (`FR-003`), using Neo-Brutalist Sky Blue link button styling (`border-2 border-[#0F172A] bg-[#FFFFFF] shadow-[4px_4px_0px_#0F172A] hover:bg-[#0284C7] hover:text-[#FFFFFF]`).
  - Wire SBL News's preview image path to `/images/projects/sblnews.png` (`FR-004`) inside the `aspect-video` media stage (`object-contain`), and add a graceful fallback state if the image fails to load.
- **Rationale**:
  - Satisfies `FR-005` verbatim (Row 1: `SBL News` 7-col + `SuhayCore` 5-col; Row 2: `DAN` 5-col + `FitQuest` 7-col).
  - Giving `SBL News` a 7-column desktop span (`lg:col-span-7`) provides generous horizontal room for its 13 technology badges and 4 action buttons (`View Case Study`, `Ask AI about this`, `Live Deployment`, `GitHub Repo`) without badge clipping or overflow.
  - Using `vertical-stack` across all 4 cards ensures uniform media-stage aspect ratio (`aspect-video`) and predictable card heights in each asymmetric 7+5 / 5+7 row while preserving the `horizontal-split` capability in `ExperienceSection.tsx` for any future 12-column cards.
- **Alternatives Considered**:
  - *Keeping SuhayCore at `lg:col-span-12` and placing 3 cards on Row 2 (`4 + 4 + 4`)*: Rejected because it violates `FR-005` and cramps SBL News's 13 badges and 4 action buttons into a 4-column cell.
  - *Rendering disabled/placeholder outbound buttons for projects without `liveUrl` / `githubUrl`*: Rejected because `FR-003` and the Edge Cases specification explicitly require outbound action buttons to render only when URLs are defined.

---

## 2. Multi-Stack Generalist Positioning Across Hero, About, Milestones & Skills (`FR-006`, `FR-007`, `FR-008`)

- **Decision**:
  - **Hero & Summary (`PROFILE_SUMMARY` in `frontend/src/data/resume.ts` and `docs/resume.md`)**:
    - Update `headline` and `coreStackSubheadline` (or framing copy) and `summaryBio` / `aboutNarrative` from `.NET`-exclusive framing to a versatile polyglot Full-Stack & AI Engineer narrative spanning C#/.NET 10/Blazor, Next.js/React/TypeScript, Python/FastAPI/Gemini AI pipelines, and Kotlin/Android—while keeping all existing facts (SuhayCore, DAN/DACON, FitQuest, BPSU 2026) intact.
    - Update the Hero portrait caption badge in `HeroSection.tsx` from `.NET 10 / AI` to `Full-Stack / AI` (or `.NET • Next.js • AI`) while keeping `heroBadge: "Full-Stack & AI"`.
  - **Milestones (`MILESTONE_ITEMS` in `frontend/src/data/resume.ts`)**:
    - Add `milestone-sbl-news-2026` (`2026` — `SBL News Research Hub`: "Architected an AI-powered sports-science research hub with Next.js 15, React 19, TypeScript, Supabase pgvector, and an automated daily Python + Google Gemini ingestion pipeline.") alongside the existing 4 milestones (`FitQuest`, `DACON Systems Internship`, `SuhayCore .NET 10 Lead`, `BS Computer Science Grad`).
  - **Skills (`SKILL_NODES` & `SKILL_CATEGORIES` in `frontend/src/data/resume.ts`)**:
    - Add SBL News technologies to `SKILL_CATEGORIES` and `SKILL_NODES` (or enrich existing nodes' `pillMatchLabels`, `resumeUsageSummary`, and `relatedExperienceIds` to include `"sbl-news"` alongside new dedicated nodes for `TypeScript`, `Next.js / React`, `Tailwind CSS / UI`, `Google Gemini / RAG`, and `CI/CD & Testing` (`Vitest / pytest`, `GitHub Actions`, `Zod`, `Pydantic`)).
    - Update `SkillsSection.tsx` and `TechGlobe3D.tsx` copy so the dynamic node count (`${SKILL_NODES.length} core technical skills`) is rendered accurately rather than hardcoded to `22` if new nodes are added, or consolidate new pills cleanly onto Fibonacci-sphere nodes so visual balance on the 3D globe is preserved.
- **Rationale**:
  - Directly fulfills `FR-006`, `FR-007`, and `FR-008` so visitors see a coherent generalist story across Hero, About, Timeline, 3D Tech Globe, and Categorized Pill Table, and every SBL News skill pill in the table maps to a 3D Globe node via `findSkillNodeForPill()` with `relatedExperienceIds` including `"sbl-news"`.
- **Alternatives Considered**:
  - *Adding 13 separate new 3D globe nodes (bringing the globe from 22 to 35 nodes)*: 35 nodes on a 640×400 canvas causes excessive label overlap. Instead, adding 4 focused high-signal nodes (`TypeScript`, `Next.js / React`, `Tailwind CSS`, `Gemini AI & RAG`)—bringing the globe to 26 well-spaced Fibonacci nodes—and mapping related SBL News pills (`Next.js 15`, `React 19`, `TypeScript`, `Tailwind CSS v4`, `Radix UI`, `Zod`, `Pydantic`, `Google Gemini API`, `pgvector`, `Vitest / pytest`, `GitHub Actions`) via `pillMatchLabels` plus updating existing shared nodes (`Python`, `PostgreSQL`, `Supabase`, `SQL`, `Git`, `SDLC`) to link `"sbl-news"` keeps the 3D globe visually balanced while ensuring 100% pill-to-globe synchronization.

---

## 3. Four-Layer "Ask My Resume" RAG & Local Fallback Synchronization (`FR-009`)

- **Decision**:
  Synchronize the SBL News project and generalist profile across all four RAG layers:
  1. **Database Migration (`apps/api/migrations/003_sbl_news_resume_constraints.sql`)**:
     - Author a versioned SQL migration that drops and recreates the `badge_label` and `project_id` `CHECK` constraints on `public.resume_chunks` to allow:
       - `badge_label IN ('[Work: Orani Suhay Foundation]', '[Work: DACON Corp]', '[Project: SBL News]', '[Project: FitQuest]', '[Education: BPSU]', '[Certifications]')`
       - `project_id IN ('suhaycore', 'dan', 'sbl-news', 'fitquest') OR project_id IS NULL`
     - Apply the migration via the connected Supabase MCP server (`supabase_mcp.apply_migration`) in accordance with Constitutional Principle V.
  2. **Markdown Knowledge Source (`docs/resume.md`) & Seeder (`backend/app/services/seed_resume_chunks.py`)**:
     - Update `docs/resume.md` summary and skills to reflect Allen's multi-stack generalist profile and add a `### PROJECTS SBL News | Next.js 15, React 19, TypeScript, Tailwind CSS v4, Python, Google Gemini API, Supabase (PostgreSQL / pgvector)` section before `FitQuest`.
     - Add `"sbl_news"` (`chunk_key="project-sbl-news"`, `section="Projects - SBL News"`, `badge_label="[Project: SBL News]"`, `target_section_id="experience"`, `target_card_id="card-project-sbl-news"`, `project_id="sbl-news"`) to `_SECTION_SPECS`, `_classify_section`, and `_infer_canonical_targets` in `backend/app/services/seed_resume_chunks.py`.
     - Ensure `parse_resume_markdown()` splits `### PROJECTS SBL News` and `### PROJECTS FitQuest` into their distinct project buckets cleanly.
  3. **FastAPI Schemas & RAG Service (`backend/app/schemas/ask_resume.py`, `backend/app/services/rag_service.py`)**:
     - Add `"sbl-news"` to `ProjectContextId`.
     - Add `"Projects - SBL News"` to `ResumeSectionName` and `SECTION_CITATION_DEFAULTS`.
     - Add `"[Project: SBL News]"` to `CitationBadgeLabel`.
     - Add `"card-project-sbl-news"` to `TargetCardId`.
     - Update `GROUNDING_SYSTEM_PROMPT`, `RESUME_CHUNKS`, `_RESUME_DOMAIN_TERMS` (adding `"sbl"`, `"sblnews"`, `"sbl-news"`, `"nextjs"`, `"next.js"`, `"react"`, `"typescript"`, `"tailwind"`, `"radix"`, `"zod"`, `"pydantic"`, `"vitest"`, `"pytest"`, `"feedparser"`, `"httpx"`, `"sports-science"`, `"ingestion"`, `"failover"`), and `_build_guardrail_refusal_response()` in `backend/app/services/rag_service.py`.
  4. **Frontend RAG Client & Drawer (`frontend/src/lib/ask-resume-client.ts`, `frontend/src/components/overlays/AskResumeDrawer.tsx`)**:
     - Add `"[Project: SBL News]"` to `CitationBadgeLabel` and `CANONICAL_BADGE_TARGETS`.
     - Add `"card-project-sbl-news"` to `TargetCardId` and `VALID_CARD_IDS`.
     - Add `"Projects - SBL News"` to `SECTION_CITATION_DEFAULTS` and `LOCAL_KNOWLEDGE_BLOCKS`.
     - Add SBL News domain keywords to `RESUME_DOMAIN_TERMS`.
     - Update `PROJECT_LABELS` (`"sbl-news": "SBL News (Next.js 15 / Python Gemini RAG)"`) and `INLINE_BADGE_PATTERN` (including `\[Project: SBL News\]`) in `AskResumeDrawer.tsx`.
- **Rationale**:
  - Guarantees zero schema validation errors at the database (`CHECK` constraint), backend API (Pydantic 2.14.3 `Literal` types), or frontend citation parser (`INLINE_BADGE_PATTERN`) levels.
  - Ensures both live Gemini RAG (`gemini-3.5-flash-lite` + `gemini-embedding-2` 768-dim vectors) and deterministic local fallback return grounded answers with clickable `[Project: SBL News]` citations that scroll to `#card-project-sbl-news`.
- **Alternatives Considered**:
  - *Reusing `[Work: Orani Suhay Foundation]` or `[Project: FitQuest]` badge labels for SBL News*: Rejected because `FR-009` explicitly mandates clickable `[Project: SBL News]` citations that navigate to and highlight the SBL News card.
