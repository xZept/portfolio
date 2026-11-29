---

description: "Actionable, dependency-ordered task list for SBL News Cross-Portfolio Integration & Generalist Positioning"
---

# Tasks: SBL News Cross-Portfolio Integration & Generalist Positioning

**Input**: Design documents from `/specs/007-sbl-news-integration/`  
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/sbl-news-contracts.md`, `quickstart.md`

**Tests**: Automated frontend tests (`Vitest`), static checks (`tsc --noEmit`, `next lint`), and backend Pydantic 2.14.3 validation tests (`pytest`) are included per `SC-004` and Constitutional Principle IV.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (`US1`, `US2`, `US3`)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Assets & Type Foundations)

**Purpose**: Ensure preview media and core TypeScript entity contracts are ready for all user stories.

- [X] T001 Verify or place the SBL News preview image at `frontend/public/images/projects/sblnews.png` (matching `FR-004`)
- [X] T002 Extend `ExperienceId` to `"sbl-news" | "suhaycore" | "dan" | "fitquest"` and add optional `liveUrl?: string` and `githubUrl?: string` fields to `ExperienceEntry` in `frontend/src/data/resume.ts`

---

## Phase 2: Foundational (Database Migration & Shared Backend Schemas)

**Purpose**: Update database `CHECK` constraints and Pydantic `Literal` schemas so SBL News records and citations are valid across Postgres and FastAPI.

**⚠️ CRITICAL**: No User Story 3 RAG seeding or backend validation work can succeed until this phase is complete.

- [X] T003 Author versioned SQL migration `apps/api/migrations/003_sbl_news_resume_constraints.sql` dropping and recreating `resume_chunks_badge_label_check` (`'[Work: Orani Suhay Foundation]'`, `'[Work: DACON Corp]'`, `'[Project: SBL News]'`, `'[Project: FitQuest]'`, `'[Education: BPSU]'`, `'[Certifications]'`) and `resume_chunks_project_id_check` (`('suhaycore', 'dan', 'sbl-news', 'fitquest') OR project_id IS NULL`) on `public.resume_chunks`
- [ ] T004 Inspect existing migrations via `supabase_mcp` (`list_migrations`) and apply `apps/api/migrations/003_sbl_news_resume_constraints.sql` via `supabase_mcp` (`apply_migration`) per Constitutional Principle V (depends on T003)
- [X] T005 [P] Update `ProjectContextId` (`"sbl-news"`), `ResumeSectionName` (`"Projects - SBL News"`), `CitationBadgeLabel` (`"[Project: SBL News]"`), `TargetCardId` (`"card-project-sbl-news"`), and `SECTION_CITATION_DEFAULTS` in `backend/app/schemas/ask_resume.py`

**Checkpoint**: Database `CHECK` constraints and Pydantic 2.14.3 schemas accept SBL News; user story phases can proceed.

---

## Phase 3: User Story 1 - Discover SBL News in Experience & Projects Bento Grid (Priority: P1) 🎯 MVP

**Goal**: Showcase **SBL News — AI-Powered Sports-Science Research Hub (2026)** in the Experience & Projects Bento Grid with its 13 tech badges, Case Study modal, preview image, conditional outbound links, and balanced 2-row asymmetric desktop layout.

**Independent Test**: Load `#experience` across desktop, tablet, and mobile viewports; verify all 4 cards (`SBL News`, `SuhayCore`, `DAN`, `FitQuest`) render in 7+5 / 5+7 desktop rows without clipping or overflow, open the SBL News Case Study modal, and verify conditional outbound links (`https://sbl-news.vercel.app/`, `https://github.com/xZept/SBLNews`).

### Implementation for User Story 1

- [X] T006 [US1] Add the `sbl-news` entry (`title: "SBL News — AI-Powered Sports-Science Research Hub"`, `dateRange: "2026"`, `statusBadge: "Shipped"`, `previewImage: "/images/projects/sblnews.png"`, 13 exact `techTags`: `Next.js 15`, `React 19`, `TypeScript`, `Tailwind CSS v4`, `Radix UI`, `Zod`, `Python`, `Google Gemini API`, `Pydantic`, `Supabase`, `PostgreSQL / pgvector`, `Vitest / pytest`, `GitHub Actions`, `liveUrl: "https://sbl-news.vercel.app/"`, `githubUrl: "https://github.com/xZept/SBLNews"`, Case Study details) and rebalance `EXPERIENCE_ENTRIES` into two-row asymmetric desktop pairing (`sbl-news` `lg:col-span-7` + `suhaycore` `lg:col-span-5`; `dan` `lg:col-span-5` + `fitquest` `lg:col-span-7`, all `lg:row-span-1`, `vertical-stack`) in `frontend/src/data/resume.ts` (depends on T002)
- [X] T007 [P] [US1] Map `sbl-news: "card-project-sbl-news"` in `EXPERIENCE_CARD_IDS`, render conditional Neo-Brutalist outbound link buttons (`Live Deployment` and `GitHub Repo`, `<a target="_blank" rel="noopener noreferrer">`) only when `entry.liveUrl` / `entry.githubUrl` are defined, and add clean image-error fallback inside the `aspect-video` media stage in `frontend/src/components/sections/ExperienceSection.tsx`
- [X] T008 [P] [US1] Render conditional Neo-Brutalist outbound link buttons (`Live Deployment` and `GitHub Repo`) in `frontend/src/components/overlays/CaseStudyModal.tsx` when `entry.liveUrl` / `entry.githubUrl` are defined

### Tests for User Story 1

- [X] T009 [US1] Update `frontend/tests/bento-grid-experience.test.tsx` to assert 4-card DOM order (`["card-project-sbl-news", "card-work-suhay", "card-work-dacon", "card-project-fitquest"]`), 7+5 / 5+7 column spans, `bento-media-stage-sbl-news`, image error fallback state, and conditional outbound links (rendered for `sbl-news`, omitted for `suhaycore`, `dan`, `fitquest`)
- [X] T010 [P] [US1] Update `frontend/tests/sections-us1.test.tsx` to assert all 4 Experience cards (`SBL News`, `SuhayCore`, `DAN`, `FitQuest`), `View Case Study` button count (`4`), and SBL News Case Study modal rendering

**Checkpoint**: User Story 1 is complete and independently testable as the MVP increment.

---

## Phase 4: User Story 2 - Experience Generalist Multi-Stack Positioning Across Hero, About, and Skills (Priority: P2)

**Goal**: Reframe Hero, About, Milestones, 3D Tech Globe, and Categorized Pill Table from `.NET`-exclusive framing to a versatile multi-stack Full-Stack & AI Engineer narrative cross-linking SBL News.

**Independent Test**: Inspect Hero, About, Timeline/Milestones, 3D Tech Globe, and Categorized Pill Table; verify updated generalist copy, SBL News (2026) milestone, and SBL News skill-node cross-links without removing existing records.

### Implementation for User Story 2

- [X] T011 [P] [US2] Update `PROFILE_SUMMARY` (`headline`, `coreStackSubheadline`, `summaryBio`, `aboutNarrative`) for balanced multi-stack Full-Stack & AI Engineer positioning (.NET/Blazor, Next.js/React/TypeScript, Python/FastAPI/AI pipelines, Kotlin/Android) and add `milestone-sbl-news-2026` to `MILESTONE_ITEMS` in `frontend/src/data/resume.ts`
- [X] T012 [P] [US2] Update `SKILL_CATEGORIES` and `SKILL_NODES` in `frontend/src/data/resume.ts` to add `TypeScript`, `Next.js / React`, `Tailwind CSS`, and `Gemini AI & RAG` nodes, map SBL News pills (`Next.js 15`, `React 19`, `TypeScript`, `Tailwind CSS v4`, `Radix UI`, `Zod`, `Pydantic`, `Google Gemini API`, `pgvector`, `Vitest / pytest`, `GitHub Actions`), and add `"sbl-news"` to `relatedExperienceIds` on shared nodes (`Python`, `PostgreSQL`, `Supabase`, `SQL`, `JavaScript`, `HTML/CSS`, `REST APIs`, `Git`, `SDLC`)
- [X] T013 [P] [US2] Update Hero portrait caption badge to `Full-Stack / AI` in `frontend/src/components/sections/HeroSection.tsx` and update the `01 / Experience & Projects` subtitle in `frontend/src/components/sections/ExperienceSection.tsx` to reflect multi-stack systems
- [X] T014 [P] [US2] Replace hardcoded `22` skill count copy with dynamic `SKILL_NODES.length` / `nodes.length` in `frontend/src/components/sections/SkillsSection.tsx` and `frontend/src/components/sections/TechGlobe3D.tsx`

### Tests for User Story 2

- [X] T015 [US2] Update `frontend/tests/sections-us1.test.tsx`, `frontend/tests/sections-us3.test.tsx`, and `frontend/tests/skills-globe.test.tsx` to verify updated generalist Hero copy, 5 chronological milestones (including `SBL News Research Hub`), dynamic `SKILL_NODES.length` rendering in the 3D Tech Globe, and SBL News pill-to-globe synchronization

**Checkpoint**: User Stories 1 and 2 both work independently with cohesive generalist positioning across the page.

---

## Phase 5: User Story 3 - Query SBL News & Generalist Profile in "Ask My Resume" (Priority: P3)

**Goal**: Synchronize `docs/resume.md`, Supabase `pgvector` embeddings, FastAPI RAG/guardrails, and the frontend Ask My Resume client/drawer so queries about SBL News and Allen's multi-stack background return grounded answers with clickable `[Project: SBL News]` citations.

**Independent Test**: Submit SBL News architecture/stack queries and existing-project queries (`SuhayCore`, `DACON`, `FitQuest`, `BPSU`, `Certifications`) in both live RAG mode and local fallback mode; verify grounded responses and clickable `[Project: SBL News]` navigation to `#card-project-sbl-news`.

### Implementation for User Story 3

- [X] T016 [P] [US3] Update `docs/resume.md` summary and skills sections for multi-stack generalist positioning and add `### PROJECTS SBL News` covering Next.js 15, React 19, TypeScript, Tailwind CSS v4, Radix UI, Zod, Python ingestion pipeline (`httpx`, `feedparser`, Pydantic, Google Gemini API), Supabase `pgvector`, multi-provider LLM failover, Vitest/pytest, and GitHub Actions
- [X] T017 [P] [US3] Add `sbl_news` (`chunk_key="project-sbl-news"`, `section="Projects - SBL News"`, `badge_label="[Project: SBL News]"`, `target_section_id="experience"`, `target_card_id="card-project-sbl-news"`, `project_id="sbl-news"`) to `_SECTION_SPECS`, `_classify_section`, and `_infer_canonical_targets` in `backend/app/services/seed_resume_chunks.py`
- [X] T018 [P] [US3] Add SBL News `ResumeKnowledgeChunk`, update `Summary` and `Skills` chunks, include `[Project: SBL News]` in `GROUNDING_SYSTEM_PROMPT`, update `_build_guardrail_refusal_response()`, and extend `_RESUME_DOMAIN_TERMS` with SBL News keywords (`sbl`, `sblnews`, `sbl-news`, `nextjs`, `next.js`, `react`, `typescript`, `tailwind`, `radix`, `zod`, `pydantic`, `vitest`, `pytest`, `feedparser`, `httpx`, `ingestion`, `failover`, `sports-science`) in `backend/app/services/rag_service.py`
- [X] T019 [P] [US3] Add `"[Project: SBL News]"` to `CitationBadgeLabel`, `CANONICAL_BADGE_TARGETS`, `SECTION_CITATION_DEFAULTS`, `VALID_CARD_IDS` (`"card-project-sbl-news"`), `LOCAL_KNOWLEDGE_BLOCKS`, and `RESUME_DOMAIN_TERMS` in `frontend/src/lib/ask-resume-client.ts`
- [X] T020 [P] [US3] Add `"sbl-news": "SBL News (Next.js 15 / Python Gemini RAG)"` to `PROJECT_LABELS`, add `\[Project: SBL News\]` to `INLINE_BADGE_PATTERN`, and mention SBL News in the drawer welcome text in `frontend/src/components/overlays/AskResumeDrawer.tsx`
- [ ] T021 [US3] Run `python backend/app/services/seed_resume_chunks.py` to generate 768-dim `gemini-embedding-2` vectors and upsert all 8 `docs/resume.md` chunks into Supabase `public.resume_chunks` (depends on T004, T016, T017)

### Tests for User Story 3

- [X] T022 [P] [US3] Update `backend/tests/test_ask_resume_validation.py` to add `context_project_id="sbl-news"` and `[Project: SBL News]` citation validation tests while preserving `suhaycore`, `dan`, `fitquest`, `Education`, and `Certifications` assertions
- [X] T023 [P] [US3] Update `frontend/tests/ask-resume-drawer.test.tsx` and `frontend/tests/ask-resume-and-contact.test.tsx` to verify all 6 canonical inline citation badges (including `[Project: SBL News]` → `#card-project-sbl-news`) and deterministic SBL News local fallback responses

**Checkpoint**: All three user stories are complete and independently verified across both live RAG and local fallback modes.

---

## Phase 6: Polish & Cross-Cutting Quality Gates

**Purpose**: Run mandatory constitutional validation gates across backend, frontend, and Neo-Brutalist visual compliance.

- [X] T024 [P] Run `pytest backend/tests` from repository root and verify all backend Pydantic 2.14.3 and automation tests pass with 0 failures
- [X] T025 [P] Run `npx tsc --noEmit`, `npm run lint`, and `npm test -- --run` in `frontend/` and verify 0 type errors, 0 lint warnings/errors, and 0 test failures
- [ ] T026 Audit rendered Neo-Brutalist Sky Blue tokens (`#F8FAFC` canvas, `#FFFFFF` cards, `2px solid #0F172A` borders, `4px 4px 0px #0F172A` shadows, `#38BDF8` / `#0284C7` accents, zero blurry shadows or glassmorphism) and execute `specs/007-sbl-news-integration/quickstart.md` end-to-end validation

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — start immediately (`T001`, `T002`).
- **Phase 2 (Foundational)**: `T003` → `T004` (Supabase MCP migration); `T005` runs in parallel. Blocks Phase 5 (`T021`, `T022`).
- **Phase 3 (US1 - P1 MVP)**: Depends on `T001`, `T002`. `T007` and `T008` can run in parallel with `T006` once `T002` is complete; `T009` and `T010` verify US1.
- **Phase 4 (US2 - P2)**: Depends on `T002`. `T011`–`T014` can run in parallel (coordinating edits to `frontend/src/data/resume.ts` cleanly); `T015` verifies US2.
- **Phase 5 (US3 - P3)**: Depends on `T004` and `T005` for `T021` and `T022`. `T016`–`T020` can run in parallel; `T021` embeds and seeds Supabase after `T004`, `T016`, and `T017`.
- **Phase 6 (Polish)**: Depends on all desired user stories (`T024`, `T025`, `T026`).

### Parallel Example: User Story 1 & User Story 3

```bash
# US1 parallel UI work after T002:
Task: "Update ExperienceSection.tsx outbound links & image fallback" (T007)
Task: "Update CaseStudyModal.tsx outbound links" (T008)

# US3 parallel 4-layer sync:
Task: "Update docs/resume.md with SBL News & generalist profile" (T016)
Task: "Update seed_resume_chunks.py parser specs" (T017)
Task: "Update rag_service.py chunks & domain terms" (T018)
Task: "Update ask-resume-client.ts badge targets & fallback" (T019)
Task: "Update AskResumeDrawer.tsx labels & regex" (T020)
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 (`T001`–`T002`).
2. Complete Phase 3 (`T006`–`T010`) to ship SBL News in the Experience & Projects Bento Grid with Case Study modal and outbound links.
3. Validate US1 independently with `bento-grid-experience.test.tsx` and `sections-us1.test.tsx`.

### Incremental Delivery

1. Setup + Foundational (`T001`–`T005`) → Database & schema foundation ready.
2. Add User Story 1 (`T006`–`T010`) → Bento Grid & Case Study showcase live.
3. Add User Story 2 (`T011`–`T015`) → Generalist positioning across Hero, About, Milestones, and 3D Skills Globe.
4. Add User Story 3 (`T016`–`T023`) → "Ask My Resume" live `pgvector` RAG & local fallback synchronized.
5. Complete Phase 6 (`T024`–`T026`) → Full monorepo quality & visual gate sign-off.


---

## Phase 7: Convergence

- [X] T027 Replace `catch (err: any)` with `catch (err: unknown)` and safe error message narrowing in `frontend/src/app/api/notify-discord/route.ts` so `npm run lint` passes with 0 errors and 0 warnings per Constitution IV (contradicts)
- [ ] T028 Apply `apps/api/migrations/003_sbl_news_resume_constraints.sql` to the portfolio Supabase project (`iixpswqqkxfghbujdnha`) via `supabase_mcp` (`list_migrations`, `apply_migration`) after authenticating the portfolio Supabase account per Constitution V (missing)
- [ ] T029 Run `python backend/app/services/seed_resume_chunks.py` to embed and upsert all 8 `docs/resume.md` chunks (including `project-sbl-news` with `[Project: SBL News]`) into Supabase `public.resume_chunks` per FR-009 (missing)
- [X] T030 Align `waitBetweenTries` expectation in `backend/tests/test_automation_validation.py` (`test_contact_lead_triage_workflow_discord_retry_configuration`) with `automation/n8n/workflows/contact-lead-triage.workflow.json` (`5000`) and verify `pytest backend/tests` passes with 0 failures per SC-004 (partial)
- [X] T031 Update `buildGuardrailRefusalResponse()` in `frontend/src/lib/ask-resume-client.ts`, `DEFAULT_FOLLOWUPS` / `STARTER_PROMPTS`, and the inline badge wiring test in `frontend/tests/ask-resume-drawer.test.tsx` + `frontend/tests/visual-system.test.tsx` to include SBL News (`[Project: SBL News]` and `#card-project-sbl-news`) across all 6 canonical badges per US3/AC1 (partial)
- [X] T032 Update `seed_resume_chunks.py` `skills` `_SectionSpec` metadata `tech_tags` in `backend/app/services/seed_resume_chunks.py` to include SBL News skills (`TypeScript`, `Next.js 15`, `React 19`, `Tailwind CSS v4`, `Radix UI`, `Zod`, `Pydantic`, `Google Gemini API`, `pgvector`, `GitHub Actions`, `Vitest / pytest`) per FR-006 (partial)

---

## Phase 8: Convergence

- [ ] T033 CRITICAL: Authenticate `supabase_mcp` to the portfolio Supabase project (`iixpswqqkxfghbujdnha`), inspect existing migrations (`list_migrations`), and apply `apps/api/migrations/003_sbl_news_resume_constraints.sql` via `supabase_mcp` (`apply_migration`) per Constitution V (missing)
- [ ] T034 Run `python backend/app/services/seed_resume_chunks.py` from `backend/` to generate 768-dim `gemini-embedding-2` vectors and upsert all 8 `docs/resume.md` chunks (including `project-sbl-news` with `badge_label = '[Project: SBL News]'` and `project_id = 'sbl-news'`) into Supabase `public.resume_chunks` per FR-009 (missing)
- [ ] T035 Execute end-to-end quickstart validation (`specs/007-sbl-news-integration/quickstart.md`) verifying live `public.resume_chunks` vector retrieval for SBL News alongside rendered Neo-Brutalist Sky Blue visual tokens per SC-003 (partial)

