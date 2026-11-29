# Decision: SBL News Cross-Portfolio Integration & Generalist Positioning

- **Slug**: sbl-news
- **Decided**: 2026-11-29T17:45:55+08:00
- **Verdict**: go
- **Artifacts reviewed**: intake.md | research.md | problem.md | concept.md

## Scorecard

| Criterion | Rating | Justification |
|-----------|--------|---------------|
| Problem validity | strong | The portfolio currently omits SBL News (2026) and frames Allen narrowly around `.NET / Blazor`, leaving his TypeScript/Next.js 15/React 19 and automated Python/Gemini ingestion engineering invisible to recruiters (`problem.md`, `research.md`). |
| Evidence strength | strong | High-confidence codebase audit (`research.md`) verified every affected UI surface, test assertion, Pydantic/TypeScript `Literal` contract, and PostgreSQL `CHECK` constraint. |
| Value vs. inaction | strong | Showcasing SBL News across the Bento Grid, Skills/About sections, and "Ask My Resume" RAG assistant positions Allen as a versatile polyglot generalist rather than a single-stack candidate (`problem.md` + owner directive). |
| Feasibility / appetite | strong | Option C (`medium` appetite in `concept.md`) extends well-structured data arrays (`resume.ts`, `docs/resume.md`), existing UI components, and a single versioned SQL `CHECK` constraint migration without introducing unapproved dependencies. |
| Strategic fit | strong | Aligns 100% with all five Core Principles of `.specify/memory/constitution.md` v1.1.0 (pinned stack, Neo-Brutalist Sky Blue tokens, anti-vibe-coding rules, strict TS/lint/Pydantic gates, and Git-first Supabase MCP migrations) and directly fulfills the owner's generalist portfolio strategy. |
| Risk posture | adequate | Multi-file enum coupling, 4-card Bento Grid density, 3D Skills Globe node balance, and existing Vitest card-count assertions are mapped and guarded by automated gates; only SBL News URLs, preview media, and exact grid row pairing remain to clarify in `/speckit-specify`. |

## Verdict & Rationale

**Verdict: `go` (Option C — Full Cross-Portfolio Re-Integration + Generalist Positioning).** The problem and codebase evidence are `strong`, value clearly outweighs inaction, and all constitutional constraints are satisfied. While `concept.md` conservatively recommended Option B to avoid altering the portfolio's prior `.NET 10 / Blazor`-centric framing, the portfolio owner explicitly overrode that constraint—choosing **Option C** so recruiters see a stack-versatile generalist capable of delivering across .NET/Blazor, Next.js/React/TypeScript, Python/FastAPI/AI pipelines, and Kotlin/Android. That directive resolves the scope/positioning question from `problem.md`; the remaining asset and layout details (outbound URLs, preview image, and 4-card Bento span pairing) are non-blocking specification inputs appropriate for `/speckit-specify` and `/speckit-clarify`.

## If go — Handoff to `/speckit-specify`

- **Problem**: Technical recruiters visiting the portfolio or querying "Ask My Resume" cannot see **SBL News (2026)** and currently encounter `.NET`-first framing rather than a balanced view of Allen's multi-stack full-stack & AI engineering capabilities.
- **Chosen approach**: **Option C — Full Cross-Portfolio Re-Integration + Generalist Positioning** (`medium` appetite, selected by stakeholder override over `concept.md`'s Option B default).
- **In scope**:
  - **Experience & Projects Bento Grid**: Add **SBL News — AI-Powered Sports-Science Research Hub (`2026`)** alongside SuhayCore, DAN (DACON), and FitQuest (preserving all existing entries), with recruiter-focused architecture bullets, full tech stack badges (`Next.js 15`, `React 19`, `TypeScript`, `Tailwind CSS v4`, `Radix UI`, `Zod`, `Python`, `Google Gemini API`, `Pydantic`, `Supabase`, `PostgreSQL / pgvector`, `Vitest / pytest`, `GitHub Actions`), Case Study modal details, and outbound action buttons for the live deployment and GitHub repository.
  - **Generalist Cross-Portfolio Updates**: Reframe Hero/Summary/About copy (`PROFILE_SUMMARY` and `docs/resume.md`) from `.NET`-exclusive emphasis to a versatile multi-stack Full-Stack & AI Engineer narrative; add SBL News (2026) to `MILESTONE_ITEMS`; and integrate SBL News technologies and `relatedExperienceIds` into `SKILL_NODES` (3D Tech Globe) and `SKILL_CATEGORIES` (Categorized Pill Table).
  - **"Ask My Resume" 4-Layer RAG Sync**: Author and apply a versioned SQL migration in `apps/api/migrations/` via `supabase_mcp` to extend `public.resume_chunks` `CHECK` constraints (`badge_label` and `project_id`); add SBL News + generalist summary/skills updates to `docs/resume.md`, `seed_resume_chunks.py`, `ask_resume.py`, `rag_service.py`, `ask-resume-client.ts`, and `AskResumeDrawer.tsx`; and embed/upsert chunks into Supabase `pgvector` using `gemini-embedding-2` (768 dims).
  - **Quality & Visual Gates**: Strictly uphold Neo-Brutalist Sky Blue tokens (`#FFFFFF` cards, `2px solid #0F172A` borders, `4px 4px 0px #0F172A` shadows, `#38BDF8` / `#0284C7` accents) and pass `tsc --noEmit`, `next lint` (zero warnings/errors), Vitest suites, and backend Pydantic 2.14.3 `pytest` suites.
- **Out of scope**:
  - Removing or degrading existing SuhayCore, DAN/DACON, FitQuest, BPSU Education, or Certifications entries.
  - Modifying the external SBL News repository or introducing unapproved dependencies/visual styles into the portfolio monorepo.
- **Success metrics**:
  - All 4 Experience & Project entries (including SBL News with full badges and outbound links) render in the Bento Grid with zero text clipping, badge overflow, or horizontal page overflow across desktop, tablet, and mobile viewports.
  - Hero, About, and Skills (3D Globe + Pill Table) reflect Allen's multi-stack generalist profile and cross-link SBL News alongside SuhayCore, DAN, and FitQuest.
  - "Ask My Resume" returns grounded answers with clickable `[Project: SBL News]` citations for SBL News architecture/stack queries (both live Gemini RAG and local fallback) without regressing answers for SuhayCore, DACON, FitQuest, BPSU, or Certifications.
  - `tsc --noEmit`, `next lint`, frontend Vitest tests, and backend Pydantic `pytest` tests pass with 0 errors and 0 warnings.
- **Carried-forward open questions**:
  - [NEEDS CLARIFICATION: What are the exact live deployment URL and GitHub repository URL for SBL News (and should outbound buttons also be added for any existing projects or only rendered when URLs are defined)?]
  - [NEEDS CLARIFICATION: What preview image asset should SBL News use in `frontend/public/images/projects/` (user-provided screenshot vs. generated Neo-Brutalist preview asset)?]
  - [NEEDS CLARIFICATION: In the 12-column desktop Bento Grid, what card ordering and column-span pairing should be used across the 4 entries (SuhayCore, DAN, SBL News, FitQuest)?]
