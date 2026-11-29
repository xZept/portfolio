# Quickstart & Validation Guide: SBL News Cross-Portfolio Integration & Generalist Positioning

**Feature**: `007-sbl-news-integration`  
**Date**: 2026-11-29

---

## Prerequisites

1. **Node.js & npm**: Node 20+ with dependencies installed in `frontend/` (`npm install`).
2. **Python 3.13**: Virtual environment configured in `backend/` with `fastapi`, `pydantic`, `pytest`, `psycopg`, and `google-genai`.
3. **Preview Asset**: Place the SBL News preview image at `frontend/public/images/projects/sblnews.png` (or ensure the generated/provided Neo-Brutalist preview image exists at that path).
4. **Supabase MCP & Credentials**: Connected `supabase_mcp` server and `backend/.env` with `GEMINI_API_KEY` and `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY` (or `SUPABASE_DB_URL`).

---

## 1. Database Migration & Knowledge Base Seeding Validation

1. **Inspect & Apply Migration via Supabase MCP**:
   - Verify `apps/api/migrations/003_sbl_news_resume_constraints.sql` is committed/saved in Git.
   - Apply `003_sbl_news_resume_constraints.sql` using the connected Supabase MCP server (`apply_migration`).
2. **Seed Updated `docs/resume.md` Chunks**:
   ```powershell
   python backend/app/services/seed_resume_chunks.py
   ```
   - **Expected Outcome**: Parses 8 sections from `docs/resume.md` (including `project-sbl-news` with `badge_label = '[Project: SBL News]'` and `project_id = 'sbl-news'`), generates 768-dimension `gemini-embedding-2` vectors, and upserts all 8 rows into `public.resume_chunks` without `CHECK` constraint errors.

---

## 2. Backend Pydantic & RAG Validation Gate

Run the backend pytest suites from the repository root:

```powershell
pytest backend/tests
```

- **Expected Outcome**:
  - `test_ask_resume_validation.py`, `test_automation_validation.py`, and `test_cors_preflight.py` pass with 0 errors.
  - Queries with `context_project_id: "sbl-news"` or questions about SBL News's Next.js 15 / React 19 / Python / Gemini / `pgvector` architecture return `200 OK` with citation `badge_label: "[Project: SBL News]"` and `target_card_id: "card-project-sbl-news"`.
  - Existing queries for `suhaycore`, `dan`, `fitquest`, `Education`, and `Certifications` continue to pass with 0 regressions.

---

## 3. Frontend Type-Check, Linter & Vitest Validation Gates

Run the frontend quality gates from `frontend/`:

```powershell
cd frontend
npx tsc --noEmit
npm run lint
npm test -- --run
```

- **Expected Outcome**:
  - `npx tsc --noEmit` exits with code `0` (0 type errors).
  - `npm run lint` (`next lint`) exits with code `0` (0 warnings, 0 errors).
  - `npm test -- --run` (Vitest) passes all suites (`bento-grid-experience.test.tsx`, `sections-us1.test.tsx`, `sections-us3.test.tsx`, `skills-globe.test.tsx`, `ask-resume-drawer.test.tsx`, `ask-resume-and-contact.test.tsx`, `visual-system.test.tsx`, etc.).

---

## 4. End-to-End Visual & Interactive Verification

1. **Experience & Projects Bento Grid (`#experience`)**:
   - Confirm 4 cards render in chronological two-row asymmetric pairing on desktop:
     - Row 1: `SBL News` (`lg:col-span-7`) + `SuhayCore` (`lg:col-span-5`)
     - Row 2: `DAN` (`lg:col-span-5`) + `FitQuest` (`lg:col-span-7`)
   - Confirm `SBL News` displays all 13 tech badges, its `/images/projects/sblnews.png` preview, `View Case Study`, `Ask AI about this`, and outbound buttons for `https://sbl-news.vercel.app/` and `https://github.com/xZept/SBLNews`.
   - Confirm `SuhayCore`, `DAN`, and `FitQuest` do not render broken or empty outbound link buttons.
2. **Generalist Positioning (`#top`, `#about`, `#skills`)**:
   - Confirm Hero and About present Allen's multi-stack Full-Stack & AI Engineer profile across .NET/Blazor, Next.js/React/TypeScript, Python/FastAPI/AI pipelines, and Kotlin/Android.
   - Confirm `SBL News (2026)` appears in the Timeline / Milestones list.
   - Confirm SBL News technologies in the 3D Tech Globe and Categorized Pill Table synchronize on click and cross-link to SBL News.
3. **"Ask My Resume" Assistant Drawer**:
   - Click `Ask AI about this` on the SBL News card or ask *"How does SBL News handle daily research ingestion and semantic search?"*.
   - Confirm the response includes a clickable `[Project: SBL News]` badge that scrolls to and highlights `#card-project-sbl-news`.
