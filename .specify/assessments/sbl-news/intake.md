# Idea Intake: SBL News Portfolio & RAG Knowledge Base Addition

- **Slug**: sbl-news
- **Created**: 2026-11-29T17:35:58+08:00
- **Source**: pasted text
- **Type**: improvement

## Idea (as captured)

> Add my new project, **SBL News (2026)**, to the portfolio monorepo alongside existing projects (preserving FitQuest and all current Experience & Project entries), and update the portfolio's "Ask My Resume" RAG knowledge base so the AI assistant can answer detailed questions about SBL News's architecture and tech stack.
>
> ### SBL News Tech Stack & Architecture Reference
> Include the complete SBL News stack in the project specification, UI metadata/badges, and RAG knowledge documents:
> - **Frontend (`web/`)**: Next.js 15 (`15.2.4`, App Router), React 19 (`19.0.0`), TypeScript (`5.8.2`), Tailwind CSS v4 (`4.0.9`), Radix UI (`@radix-ui/react-slot`, `@radix-ui/react-tabs`), `class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-react`
> - **Backend, Database & Auth**: Supabase (`@supabase/supabase-js`, `@supabase/ssr`) for PostgreSQL, OAuth authentication, Storage (avatars), and `pgvector` semantic embedding search; Next.js Server Actions and Route Handlers (`/api/ai-search`)
> - **Data Ingestion Pipeline (`pipeline/`)**: Python (`>=3.12`), `google-genai`, `pydantic`, `httpx`, `feedparser`, `supabase`
> - **AI / LLM Layer**: Google Gemini API (`google-genai` for structured literature metadata extraction and deterministic evidence scoring) + multi-provider LLM failover client (`web/src/lib/ai-search/`) with response caching and per-user quota enforcement
> - **Validation, Testing & CI/CD**: Zod (`3.24.2`), Vitest (`3.0.8`), ESLint (`9.22.0`), `pytest`, GitHub Actions (`ci-verify.yml` and scheduled `daily-ingestion.yml`)
>
> ### User Stories & Functional Requirements
>
> 1. **Add SBL News to the Experience & Projects Bento Grid**
>    - Add a new project entry for **SBL News — AI-Powered Sports-Science Research Hub** (`2026`) in the `01 / Experience & Projects` section while keeping FitQuest and all existing project/experience cards intact.
>    - Ensure the responsive CSS Bento Grid layout accommodates the additional card cleanly across desktop, tablet, and mobile viewports with zero text clipping or media overflow.
>    - Display concise, recruiter-focused highlights covering:
>      - Automated daily Python ingestion pipeline (GitHub Actions, `httpx`, `feedparser`, Pydantic, Google Gemini API) that extracts structured study metadata and computes deterministic evidence scores.
>      - Hybrid keyword and `pgvector` semantic search with an authenticated Ask AI synthesis workspace featuring multi-provider LLM failover, database-backed response caching, and per-user quota enforcement.
>      - Full-stack research hub (Next.js 15 App Router, React 19, TypeScript, Tailwind CSS v4, Radix UI, Zod, Supabase OAuth/PostgreSQL/Storage) with study discovery, threaded discussions, direct messaging, and admin moderation backed by Vitest/ESLint/pytest CI checks.
>    - Render scannable tech stack badges covering the full stack (`Next.js 15`, `React 19`, `TypeScript`, `Tailwind CSS v4`, `Radix UI`, `Zod`, `Python`, `Google Gemini API`, `Pydantic`, `Supabase`, `PostgreSQL / pgvector`, `Vitest / pytest`, `GitHub Actions`) and outbound action buttons for the live deployment and GitHub repository.
>
> 2. **Sync "Ask My Resume" RAG Knowledge Base**
>    - Add a dedicated SBL News project entry (overview, architecture, automated ingestion pipeline, AI failover/caching, and complete frontend/backend/pipeline/CI tech stack) to the portfolio's RAG knowledge base documents without altering existing FitQuest, SuhayCore, DACON, or portfolio chunks.
>    - Re-embed and upsert the new SBL News chunks into Supabase (`pgvector`) using `gemini-embedding-2` so recruiter queries in the "Ask My Resume" drawer retrieve grounded SBL News details with accurate source citations.
>
> ### Constitutional & Quality Constraints
> - **Visual System**: Strictly follow the Neo-Brutalist Sky Blue tokens (`#FFFFFF` card surface, `2px solid #0F172A` borders, `4px 4px 0px #0F172A` hard offset shadows, `#38BDF8` accent / `#0284C7` hover). No blurry shadows, glassmorphism, or purple/pink gradients.
> - **Database & Migrations**: If any database schema or seed updates are needed for RAG ingestion, author a versioned `.sql` migration in `apps/api/migrations/` first and apply it via the Supabase MCP server.
> - **Validation Gates**: Frontend changes must pass `tsc --noEmit` and `next lint` with zero errors and zero warnings; any backend ingestion/API updates must pass automated Pydantic 2.14.3 validation tests.
>
> ### Acceptance Criteria
> - SBL News renders in the Projects grid alongside FitQuest and all existing entries with its full tech stack badges, consistent Neo-Brutalist Sky Blue styling, and responsive alignment.
> - Asking the "Ask My Resume" chatbot about SBL News's features or specific tech stack returns accurate, grounded details with source citations while preserving answers for FitQuest and prior experience.
> - `tsc --noEmit`, `next lint`, and backend Pydantic tests pass with zero errors or warnings.

## Restated

Add a new project card for **SBL News (2026)** — an AI-powered sports-science research hub — to the portfolio's `01 / Experience & Projects` Bento Grid while preserving all existing entries, and add corresponding SBL News documentation chunks (embedded via `gemini-embedding-2` into Supabase `pgvector`) to the "Ask My Resume" RAG knowledge base.

## Origin & Context

- **Raised by**: Portfolio owner / user
- **Trigger**: Completion or release of the new SBL News (2026) project, prompting an update to the portfolio showcase and its RAG assistant.

## First-Glance Unknowns

- [NEEDS CLARIFICATION: What are the exact live deployment URL and GitHub repository URL for SBL News to wire into the outbound action buttons?]
- [NEEDS CLARIFICATION: What Bento Grid card span/placement and visual media (e.g., screenshot, icon, or text-only) should SBL News use relative to FitQuest and existing entries?]
- [NEEDS CLARIFICATION: Where are the RAG knowledge base documents, embedding ingestion scripts, and database migrations located in the current repository (e.g., `backend/` vs `apps/api/migrations/`), and which embedding model/dimensions are currently active in Supabase?]
- [NEEDS CLARIFICATION: Are any database schema changes required for the SBL News RAG chunks, or is this strictly an additive document/chunk upsert?]
