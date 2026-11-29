# Idea Research: SBL News Portfolio & RAG Knowledge Base Addition

- **Slug**: sbl-news
- **Created**: 2026-11-29T17:37:50+08:00
- **Evidence confidence (overall)**: high

## Users & Demand

- Portfolio visitors (technical recruiters, hiring managers, and engineering leads) evaluate Allen's capabilities through two primary surfaces: the `01 / Experience & Projects` Bento Grid and the interactive "Ask My Resume" RAG drawer — [source: `frontend/src/app/page.tsx`, `frontend/src/components/sections/ExperienceSection.tsx`, `frontend/src/components/overlays/AskResumeDrawer.tsx`] (confidence: high, cited)
- The current portfolio showcases three entries — `suhaycore` (.NET 10 / Blazor, 2026), `dan` (FastAPI / Gemini RAG at DACON Corp, 2026), and `fitquest` (Android / Kotlin, 2025) — and contains zero Next.js / React 19 / TypeScript projects in the Experience & Projects section — [source: `frontend/src/data/resume.ts`, `docs/resume.md`] (confidence: high, cited)
- Adding SBL News (2026) directly addresses a stated owner requirement to showcase modern full-stack TypeScript (Next.js 15, React 19, Tailwind CSS v4, Radix UI, Zod, Vitest) and automated Python/Gemini/pgvector ingestion pipeline engineering alongside existing entries — [source: `.specify/assessments/sbl-news/intake.md`] (confidence: high, cited)
- Recruiters asking the "Ask My Resume" chatbot about Next.js, React, TypeScript, hybrid semantic search, or SBL News will expect grounded answers with clickable source citations rather than an off-topic guardrail refusal or fallback to unrelated projects — [source: ASSUMPTION based on `.specify/assessments/sbl-news/intake.md` and `backend/app/services/rag_service.py`] (confidence: high, assumption)

## Prior Art

- **12-Column Experience Bento Grid (`005-bento-grid-experience`)** — `ExperienceSection.tsx` renders `EXPERIENCE_ENTRIES` inside a responsive 12-column CSS Grid (`grid-cols-1 lg:grid-cols-12`). Currently, Row 1 holds `suhaycore` (`lg:col-span-12`, `horizontal-split`) and Row 2 pairs `dan` (`lg:col-span-7`, `vertical-stack`) with `fitquest` (`lg:col-span-5`, `vertical-stack`). Every card requires a `previewImage` rendered in an `aspect-video` `next/image` media stage (`data-testid="bento-media-stage-${entry.id}"`) and maps its `entry.id` through `EXPERIENCE_CARD_IDS` — [source: `frontend/src/components/sections/ExperienceSection.tsx`, `frontend/src/data/resume.ts`, `specs/005-bento-grid-experience/spec.md`] (confidence: high, cited)
- **Card Action Buttons Precedent** — Existing Bento Grid cards render two internal action buttons (`View Case Study` and `Ask AI about this`), while `ExperienceEntry` in `frontend/src/data/resume.ts` does not currently define `liveUrl` or `githubUrl` fields. Supporting outbound action buttons for SBL News's live deployment and GitHub repository requires extending `ExperienceEntry` (e.g., optional `liveUrl?: string` and `githubUrl?: string`) and rendering Neo-Brutalist link buttons when present — [source: `frontend/src/components/sections/ExperienceSection.tsx`, `frontend/src/data/resume.ts`] (confidence: high, cited)
- **"Ask My Resume" Multi-Layer RAG Architecture (`002-ask-my-resume` & `006-n8n-automation-layer`)** — Adding a new project to the RAG knowledge base spans four synchronized layers:
  1. **Markdown Knowledge Source (`docs/resume.md`)**: Parsed into deterministic `SeedChunk` objects by `backend/app/services/seed_resume_chunks.py` (`_SECTION_SPECS`, `_classify_section`, `_infer_canonical_targets`) and synced on push via `backend/app/services/automation_service.py` (`process_docs_sync_event`) — [source: `docs/resume.md`, `backend/app/services/seed_resume_chunks.py`, `backend/app/services/automation_service.py`] (confidence: high, cited)
  2. **Supabase `pgvector` Table Constraints (`public.resume_chunks`)**: `apps/api/migrations/001_resume_chunks_and_rpc.sql` enforces database-level `CHECK` constraints restricting `badge_label` to 5 literals (`'[Work: Orani Suhay Foundation]'`, `'[Work: DACON Corp]'`, `'[Project: FitQuest]'`, `'[Education: BPSU]'`, `'[Certifications]'`) and `project_id` to `('suhaycore', 'dan', 'fitquest') OR project_id IS NULL` — [source: `apps/api/migrations/001_resume_chunks_and_rpc.sql`, `supabase/migrations/001_resume_rag.sql`] (confidence: high, cited)
  3. **FastAPI Pydantic Schemas, Guardrails & Local Fallback**: `backend/app/schemas/ask_resume.py` enforces `Literal` types for `ProjectContextId`, `ResumeSectionName`, `CitationBadgeLabel`, and `TargetCardId`. `backend/app/services/rag_service.py` enforces pre-LLM domain filtering via `_RESUME_DOMAIN_TERMS`, instructs Gemini via `GROUNDING_SYSTEM_PROMPT` to emit only canonical badge strings, and provides offline/fallback answers via `RESUME_CHUNKS` — [source: `backend/app/schemas/ask_resume.py`, `backend/app/services/rag_service.py`] (confidence: high, cited)
  4. **Frontend RAG Client & Drawer Citation Parser**: `frontend/src/lib/ask-resume-client.ts` duplicates the canonical badge targets, card IDs, domain terms, and `LOCAL_KNOWLEDGE_BLOCKS`, while `frontend/src/components/overlays/AskResumeDrawer.tsx` parses inline badges with `INLINE_BADGE_PATTERN` and maps `PROJECT_LABELS` by `ExperienceId` — [source: `frontend/src/lib/ask-resume-client.ts`, `frontend/src/components/overlays/AskResumeDrawer.tsx`] (confidence: high, cited)

## Market & Context

- **Cost of doing nothing**: The portfolio under-represents Allen's 2026 full-stack web and AI engineering breadth (Next.js 15 App Router, React 19, TypeScript, Tailwind CSS v4, Supabase OAuth/Storage/`pgvector`, Python `google-genai` pipeline, multi-provider LLM failover, Vitest/pytest CI), and the "Ask My Resume" assistant cannot answer recruiter questions about SBL News — [source: `frontend/src/data/resume.ts`, `docs/resume.md`] (confidence: high, cited)
- **Current workaround**: Referring recruiters to external GitHub links or standalone resumes outside the interactive portfolio experience — [source: ASSUMPTION] (confidence: medium, assumption)

## Data & Constraints

- **Database CHECK Constraint Blocker**: Inserting SBL News chunks with `project_id = 'sbl-news'` (or `'sblnews'`) and `badge_label = '[Project: SBL News]'` into `public.resume_chunks` will fail unless a versioned migration (e.g., `apps/api/migrations/003_add_sbl_news_resume_constraints.sql`) alters the `badge_label` and `project_id` `CHECK` constraints first — [source: `apps/api/migrations/001_resume_chunks_and_rpc.sql`, `.specify/memory/constitution.md` Principle V] (confidence: high, cited)
- **Embedding Model & Vector Dimensionality**: Embeddings in `public.resume_chunks` use `gemini-embedding-2` with `EMBEDDING_DIMENSIONS = 768` (`extensions.vector(768)`) and an HNSW cosine index (`idx_resume_chunks_embedding_hnsw`) — [source: `backend/app/services/seed_resume_chunks.py`, `apps/api/migrations/001_resume_chunks_and_rpc.sql`] (confidence: high, cited)
- **Constitutional Visual & Quality Gates**:
  - Must use `#FFFFFF` card surface, `2px solid #0F172A` borders, `4px 4px 0px #0F172A` hard offset shadows, `#38BDF8` accent, `#0284C7` hover; no blurry shadows, glassmorphism, or purple/pink gradients — [source: `.specify/memory/constitution.md` Principles II & III] (confidence: high, cited)
  - Must pass `tsc --noEmit`, `next lint` (zero errors, zero warnings), and backend `pytest` Pydantic 2.14.3 validation tests — [source: `.specify/memory/constitution.md` Principle IV] (confidence: high, cited)
- **Existing Frontend Test Assertions**:
  - `frontend/tests/bento-grid-experience.test.tsx` explicitly asserts `expect(cardIds).toEqual(["card-work-suhay", "card-work-dacon", "card-project-fitquest"])` — [source: `frontend/tests/bento-grid-experience.test.tsx:46`] (confidence: high, cited)
  - `frontend/tests/sections-us1.test.tsx` explicitly asserts `expect(caseStudyButtons).toHaveLength(3)` — [source: `frontend/tests/sections-us1.test.tsx:83`] (confidence: high, cited)
- **Preview Media Asset**: `frontend/public/images/projects/` currently contains `suhaycore.png`, `dan.png`, and `fitquest.gif`, with no image asset yet present for SBL News — [source: `frontend/public/images/projects/`] (confidence: high, cited)

## Evidence Against the Idea

- **Bento Grid Visual Density & Row Balance**: The existing 3-card Bento Grid fills two 12-column desktop rows (`12` on row 1; `7 + 5 = 12` on row 2). Adding SBL News with 3 detailed architectural bullets, 13 tech stack badges, and 4 action buttons (`View Case Study`, `Ask AI about this`, Live URL, GitHub URL) risks crowding a narrower cell (`lg:col-span-5` or `lg:col-span-6`) unless given sufficient width (`lg:col-span-12` or re-balanced grid spans) — [source: `frontend/src/components/sections/ExperienceSection.tsx`, `frontend/src/data/resume.ts`] (confidence: high, cited)
- **Cross-Stack Synchronization Cost**: Because canonical project IDs, section names, citation badge labels, and card IDs are strictly validated across Postgres `CHECK` constraints, FastAPI Pydantic `Literal` types (`backend/app/schemas/ask_resume.py`), backend RAG fallback/guardrails (`backend/app/services/rag_service.py`, `backend/app/services/seed_resume_chunks.py`), and frontend client/drawer maps (`frontend/src/lib/ask-resume-client.ts`, `frontend/src/components/overlays/AskResumeDrawer.tsx`), adding one project requires coordinated edits across at least 8 source files, 2+ test files, and 1 SQL migration — [source: `apps/api/migrations/001_resume_chunks_and_rpc.sql`, `backend/app/schemas/ask_resume.py`, `frontend/src/lib/ask-resume-client.ts`] (confidence: high, cited)
- **Headline Positioning Focus**: The portfolio hero and summary headline emphasize "Junior .NET / Full-Stack Developer | C#, ASP.NET Core, Blazor, PostgreSQL, REST APIs"; placing a Next.js/Python project ahead of SuhayCore could dilute the primary .NET narrative if card ordering is not preserved with work experience leading — [source: `frontend/src/data/resume.ts:128-132`, `docs/resume.md:7-11`] (confidence: medium, cited)

## Gaps & Open Questions

- [NEEDS CLARIFICATION: What are the exact live deployment URL and GitHub repository URL for SBL News to wire into the outbound action buttons?]
- [NEEDS CLARIFICATION: What preview image asset should SBL News use in `frontend/public/images/projects/` (e.g., an existing screenshot path to copy in, or a newly created Neo-Brutalist architecture preview image)?]
- [NEEDS CLARIFICATION: Where should SBL News be positioned in `EXPERIENCE_ENTRIES` and what desktop Bento Grid layout should it use (e.g., after DAN and before FitQuest, or after FitQuest; `lg:col-span-12` `horizontal-split` vs re-balancing row spans with FitQuest)?]
- [NEEDS CLARIFICATION: Should SBL News also update the Skills section (`SKILL_NODES` / `SKILL_CATEGORIES` in `frontend/src/data/resume.ts`) and About timeline (`MILESTONE_ITEMS`), or remain scoped strictly to `ExperienceSection` and the "Ask My Resume" RAG pipeline?]

## Sources

- Local repository inspection only (no external URLs fetched):
  - `.specify/memory/constitution.md`
  - `.specify/assessments/sbl-news/intake.md`
  - `apps/api/migrations/001_resume_chunks_and_rpc.sql`
  - `apps/api/migrations/002_automation_layer.sql`
  - `backend/app/schemas/ask_resume.py`
  - `backend/app/services/rag_service.py`
  - `backend/app/services/seed_resume_chunks.py`
  - `backend/app/services/automation_service.py`
  - `backend/tests/test_ask_resume_validation.py`
  - `docs/resume.md`
  - `frontend/src/app/page.tsx`
  - `frontend/src/data/resume.ts`
  - `frontend/src/components/sections/ExperienceSection.tsx`
  - `frontend/src/components/overlays/CaseStudyModal.tsx`
  - `frontend/src/components/overlays/AskResumeDrawer.tsx`
  - `frontend/src/lib/ask-resume-client.ts`
  - `frontend/tests/bento-grid-experience.test.tsx`
  - `frontend/tests/sections-us1.test.tsx`
