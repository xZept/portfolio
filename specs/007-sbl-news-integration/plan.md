# Implementation Plan: SBL News Cross-Portfolio Integration & Generalist Positioning

**Branch**: `007-sbl-news-integration` | **Date**: 2026-11-29 | **Spec**: [specs/007-sbl-news-integration/spec.md](spec.md)

**Input**: Feature specification from `/specs/007-sbl-news-integration/spec.md`

## Summary

Integrate **SBL News — AI-Powered Sports-Science Research Hub (2026)** across the portfolio monorepo and reframe Allen James Laxamana's profile from `.NET`-exclusive positioning to a versatile polyglot Full-Stack & AI Engineer narrative (.NET/Blazor, Next.js/React/TypeScript, Python/FastAPI/AI pipelines, and Kotlin/Android):

1. **Experience & Projects Bento Grid (`FR-001`–`FR-005`)**: Add SBL News (`id: "sbl-news"`, card DOM ID `"card-project-sbl-news"`, preview `/images/projects/sblnews.png`, 13 tech stack badges, Case Study modal details, and conditional outbound action buttons for `https://sbl-news.vercel.app/` and `https://github.com/xZept/SBLNews`) arranged in a two-row asymmetric 12-column desktop pairing: Row 1 (`SBL News` `lg:col-span-7` + `SuhayCore` `lg:col-span-5`) and Row 2 (`DAN` `lg:col-span-5` + `FitQuest` `lg:col-span-7`).
2. **Generalist Multi-Stack Positioning (`FR-006`–`FR-008`)**: Reframe Hero, About narrative, and `docs/resume.md` to present a balanced multi-stack Full-Stack & AI Engineer narrative; add `SBL News (2026)` to `MILESTONE_ITEMS`; and integrate SBL News technologies and `relatedExperienceIds` into `SKILL_NODES` (3D Tech Globe) and `SKILL_CATEGORIES` (Categorized Pill Table).
3. **"Ask My Resume" 4-Layer RAG Sync (`FR-009`)**: Author and apply a versioned SQL migration (`apps/api/migrations/003_sbl_news_resume_constraints.sql`) via `supabase_mcp` to extend `public.resume_chunks` `CHECK` constraints (`badge_label` and `project_id`); update `docs/resume.md`, `seed_resume_chunks.py`, `ask_resume.py`, `rag_service.py`, `ask-resume-client.ts`, and `AskResumeDrawer.tsx`; and embed/upsert chunks into Supabase `pgvector` using `gemini-embedding-2` (768 dims).

## Technical Context

**Language/Version**: TypeScript 5.8 (Frontend: React 19.3 + Next.js 16.4.5 Active LTS), Python 3.13 (Backend: FastAPI 0.162.5 + Pydantic 2.14.3)

**Primary Dependencies**: Next.js 16.4.5, React 19.3, Tailwind CSS v4.1, shadcn/ui, Lucide React, FastAPI 0.162.5, Pydantic 2.14.3, Google GenAI SDK (`google-genai`, `gemini-3.5-flash-lite`, `gemini-embedding-2`), LangChain v0.3 (`langchain-google-genai`), `psycopg`, `httpx`

**Storage**: PostgreSQL 18 (Supabase) + `pgvector` (768-dim HNSW cosine index on `public.resume_chunks`) + `pg_cron`

**Testing**: Frontend: Vitest + React Testing Library (`npm test -- --run`), `tsc --noEmit`, `next lint`; Backend: `pytest` (`pytest backend/tests`)

**Target Platform**: Vercel (Next.js frontend) + Render (FastAPI backend) + Supabase (PostgreSQL 18 / `pgvector`)

**Project Type**: Full-stack web application monorepo (`frontend/`, `backend/`, `apps/api/migrations/`, `docs/`)

**Performance Goals**: Zero layout shift or horizontal overflow across 320px–1440px+ viewports; 60 fps 3D Tech Globe canvas rotation; `<2s` RAG retrieval + streaming first token or deterministic instant local fallback

**Constraints**: Strict adherence to Neo-Brutalist Sky Blue visual system (`#F8FAFC` canvas, `#FFFFFF` cards, `2px solid #0F172A` borders, `4px 4px 0px #0F172A` hard zero-blur offset shadows, `#38BDF8` accent, `#0284C7` hover; zero glassmorphism or blurry shadows); zero errors and zero warnings across `tsc --noEmit`, `next lint`, Vitest, and `pytest`; Git-first SQL migration in `apps/api/migrations/` applied via `supabase_mcp`

**Scale/Scope**: 4 Experience & Project Bento cards, 5 career timeline milestones, 26 Fibonacci-distributed 3D Tech Globe nodes across 4 skill categories, 8 deterministic RAG resume chunks in `docs/resume.md` and `public.resume_chunks`

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle / Gate | Pre-Research Status | Post-Design Status | Verification Notes |
| :--- | :--- | :--- | :--- |
| **I. Pinned Monorepo Stack Discipline** | PASS | PASS | Uses existing pinned React 19.3, Next.js 16.4.5, TypeScript 5.8, Tailwind CSS v4.1, Python 3.13, FastAPI 0.162.5, Pydantic 2.14.3, PostgreSQL 18 (`pgvector`), and Gemini (`gemini-3.5-flash-lite` + `gemini-embedding-2`). Zero new dependencies introduced. |
| **II. Neo-Brutalist Sky Blue Visual System** | PASS | PASS | All new SBL News card elements, outbound link buttons, Case Study modal actions, and citation pills use `#FFFFFF` surfaces, `2px solid #0F172A` borders, `4px 4px 0px #0F172A` shadows, `#38BDF8` primary accents, and `#0284C7` hover states (`FR-010`). |
| **III. Anti-Vibe-Coding Visual Discipline** | PASS | PASS | Zero blurry shadows (`shadow-sm`..`shadow-2xl`), zero `backdrop-blur-*` glassmorphism, and zero purple/pink gradients. |
| **IV. Strict Type Safety & Validation Gates** | PASS | PASS | Pydantic 2.14.3 `Literal` schemas in `backend/app/schemas/ask_resume.py` and TypeScript union types in `frontend/src/data/resume.ts` + `frontend/src/lib/ask-resume-client.ts` are updated in lockstep with Vitest, `pytest`, `tsc --noEmit`, and `next lint` gates (`SC-004`). |
| **V. Git-First Database Migrations via Supabase MCP** | PASS | PASS | `apps/api/migrations/003_sbl_news_resume_constraints.sql` is authored and saved in Git first, then inspected and applied via `supabase_mcp` (`list_migrations`, `apply_migration`) before seeding `public.resume_chunks`. |

## Project Structure

### Documentation (this feature)

```text
specs/007-sbl-news-integration/
├── plan.md              # This file (/speckit-plan command output)
├── research.md          # Phase 0 output (/speckit-plan command)
├── data-model.md        # Phase 1 output (/speckit-plan command)
├── quickstart.md        # Phase 1 output (/speckit-plan command)
├── contracts/
│   └── sbl-news-contracts.md  # Phase 1 API, DB migration, and UI contracts
└── tasks.md             # Phase 2 output (/speckit-tasks command - NOT created by /speckit-plan)
```

### Source Code (repository root)

```text
apps/
└── api/
    └── migrations/
        ├── 001_resume_chunks_and_rpc.sql
        ├── 002_automation_layer.sql
        └── 003_sbl_news_resume_constraints.sql  # [NEW] Extend badge_label & project_id CHECK constraints

docs/
└── resume.md                                    # [MODIFIED] Add SBL News section & generalist summary/skills

backend/
├── app/
│   ├── schemas/
│   │   └── ask_resume.py                        # [MODIFIED] Add sbl-news / [Project: SBL News] Literals
│   └── services/
│       ├── rag_service.py                       # [MODIFIED] Add SBL News chunk, domain terms & prompt badge
│       └── seed_resume_chunks.py                # [MODIFIED] Parse & classify SBL News section from docs/resume.md
└── tests/
    ├── test_ask_resume_validation.py            # [MODIFIED] Add SBL News RAG & schema boundary tests
    └── test_automation_validation.py            # [VERIFIED] Ensure doc-sync tests pass with SBL News support

frontend/
├── public/
│   └── images/
│       └── projects/
│           └── sblnews.png                      # [NEW] SBL News preview media asset
├── src/
│   ├── components/
│   │   ├── overlays/
│   │   │   ├── AskResumeDrawer.tsx              # [MODIFIED] Add sbl-news project label & inline badge regex
│   │   │   └── CaseStudyModal.tsx               # [MODIFIED] Render conditional outbound liveUrl & githubUrl links
│   │   └── sections/
│   │       ├── ExperienceSection.tsx            # [MODIFIED] Map sbl-news card ID, conditional outbound links & fallback image handling
│   │       ├── HeroSection.tsx                  # [MODIFIED] Update generalist stack badge label
│   │       ├── SkillsSection.tsx                # [MODIFIED] Dynamic skill count copy
│   │       └── TechGlobe3D.tsx                  # [MODIFIED] Dynamic skill count copy in summary footer
│   ├── data/
│   │   └── resume.ts                            # [MODIFIED] Add sbl-news entry, 2-row asymmetric Bento spans, generalist profile, milestone & skill nodes
│   └── lib/
│       └── ask-resume-client.ts                 # [MODIFIED] Add [Project: SBL News] badge targets, local knowledge block & domain terms
└── tests/
    ├── ask-resume-and-contact.test.tsx          # [MODIFIED] Add SBL News local fallback & context tests
    ├── ask-resume-drawer.test.tsx               # [MODIFIED] Verify all 6 canonical inline citation badges scroll & highlight
    ├── bento-grid-experience.test.tsx           # [MODIFIED] Verify 4-card 2-row asymmetric 7+5 / 5+7 Bento Grid & outbound links
    ├── sections-us1.test.tsx                    # [MODIFIED] Verify generalist Hero copy & 4 Experience cards
    ├── sections-us3.test.tsx                    # [MODIFIED] Verify 5 Timeline / Milestones including SBL News (2026)
    └── skills-globe.test.tsx                    # [MODIFIED] Verify updated skill nodes & SBL News pill synchronization
```

**Structure Decision**: Retain the existing monorepo layout (`frontend/`, `backend/`, `apps/api/migrations/`, `docs/`), extending canonical data models, migration history, and RAG layers in-place without adding new top-level directories or unapproved packages.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

No constitutional violations. All five Core Principles and all four Mandatory Quality Gates are satisfied without exception.
