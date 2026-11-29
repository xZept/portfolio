# Interface Contracts: SBL News Cross-Portfolio Integration & Generalist Positioning

**Feature**: `007-sbl-news-integration`  
**Date**: 2026-11-29

---

## 1. Backend REST & SSE API Contracts (`backend/app/api/v1/ask_resume.py`)

### `POST /api/v1/ask-resume` & `POST /api/v1/ask-resume/stream`

#### Request Schema (`AskResumeRequest` — Pydantic 2.14.3, `extra="forbid"`)
```json
{
  "question": "How does SBL News implement its daily Python ingestion pipeline and hybrid pgvector search?",
  "context_project_id": "sbl-news"
}
```

- `question`: `string` (required, trimmed length `2..500`)
- `context_project_id`: `"sbl-news" | "suhaycore" | "dan" | "fitquest" | null` (optional, default `null`)

#### Response Schema (`AskResumeResponse` — Pydantic 2.14.3, `extra="forbid"`)
```json
{
  "answer": "In SBL News (2026), Allen built an AI-powered sports-science research hub using Next.js 15, React 19, TypeScript, Tailwind CSS v4, and Supabase PostgreSQL/pgvector, backed by an automated daily Python ingestion pipeline (GitHub Actions, httpx, feedparser, Pydantic, Google Gemini API) and a multi-provider LLM failover client with response caching and quota enforcement. [Project: SBL News]",
  "citations": [
    {
      "section": "Projects - SBL News",
      "snippet": "Automated daily Python ingestion pipeline (GitHub Actions, httpx, feedparser, Pydantic, Google Gemini API) extracting structured study metadata and deterministic evidence scores; hybrid keyword and pgvector semantic search with multi-provider LLM failover; full-stack Next.js 15 / React 19 / TypeScript / Tailwind CSS v4 / Supabase research hub.",
      "badge_label": "[Project: SBL News]",
      "target_section_id": "experience",
      "target_card_id": "card-project-sbl-news"
    }
  ],
  "mode": "gemini-rag",
  "is_off_topic": false,
  "model_used": "gemini-3.5-flash-lite",
  "suggested_followups": [
    "How did Allen architect SuhayCore in .NET 10 & Blazor?",
    "Tell me about his RAG AI chatbot and FastAPI work at DACON.",
    "How does SBL News handle automated research ingestion and LLM failover?"
  ]
}
```

---

## 2. Database Migration Contract (`apps/api/migrations/003_sbl_news_resume_constraints.sql`)

```sql
-- Migration: 003_sbl_news_resume_constraints.sql
-- Purpose: Extend public.resume_chunks badge_label and project_id CHECK constraints
--          to support SBL News ('[Project: SBL News]', 'sbl-news').

ALTER TABLE public.resume_chunks
  DROP CONSTRAINT IF EXISTS resume_chunks_badge_label_check,
  ADD CONSTRAINT resume_chunks_badge_label_check CHECK (
    badge_label IN (
      '[Work: Orani Suhay Foundation]',
      '[Work: DACON Corp]',
      '[Project: SBL News]',
      '[Project: FitQuest]',
      '[Education: BPSU]',
      '[Certifications]'
    )
  );

ALTER TABLE public.resume_chunks
  DROP CONSTRAINT IF EXISTS resume_chunks_project_id_check,
  ADD CONSTRAINT resume_chunks_project_id_check CHECK (
    project_id IN ('suhaycore', 'dan', 'sbl-news', 'fitquest') OR project_id IS NULL
  );
```

---

## 3. UI & DOM Contracts (`frontend/src/`)

### Bento Grid Card & Outbound Link Contract (`ExperienceSection.tsx` & `CaseStudyModal.tsx`)
- **Card DOM IDs**:
  - `sbl-news` → `id="card-project-sbl-news"`
  - `suhaycore` → `id="card-work-suhay"`
  - `dan` → `id="card-work-dacon"`
  - `fitquest` → `id="card-project-fitquest"`
- **Media Stage Test IDs**:
  - `data-testid="bento-media-stage-sbl-news"` (`aspect-video`, `min-w-0 max-w-full overflow-hidden`, image `/images/projects/sblnews.png` with `object-contain` and clean fallback on error)
- **Outbound Action Links (`FR-003`)**:
  - Rendered as `<a target="_blank" rel="noopener noreferrer">` styled with Neo-Brutalist Sky Blue button tokens (`border-2 border-[#0F172A] bg-[#FFFFFF] shadow-[4px_4px_0px_#0F172A] hover:bg-[#0284C7] hover:text-[#FFFFFF]`) **only** when `entry.liveUrl` and/or `entry.githubUrl` are truthy.
  - SBL News outbound links:
    - Live Deployment: `https://sbl-news.vercel.app/`
    - GitHub Repository: `https://github.com/xZept/SBLNews`

### Citation Badge Scroll & Highlight Contract (`AskResumeDrawer.tsx`)
- `INLINE_BADGE_PATTERN` matches:
  - `[Work: Orani Suhay Foundation]` → `#card-work-suhay`
  - `[Work: DACON Corp]` → `#card-work-dacon`
  - `[Project: SBL News]` → `#card-project-sbl-news`
  - `[Project: FitQuest]` → `#card-project-fitquest`
  - `[Education: BPSU]` → `#card-education-bpsu`
  - `[Certifications]` → `#card-certifications`
