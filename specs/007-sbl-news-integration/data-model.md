# Data Model: SBL News Cross-Portfolio Integration & Generalist Positioning

**Feature**: `007-sbl-news-integration`  
**Date**: 2026-11-29  
**Source**: `specs/007-sbl-news-integration/spec.md`, `apps/api/migrations/001_resume_chunks_and_rpc.sql`, `frontend/src/data/resume.ts`, `backend/app/schemas/ask_resume.py`

---

## 1. Frontend TypeScript Entities (`frontend/src/data/resume.ts`)

### `ExperienceId`
```ts
export type ExperienceId = "sbl-news" | "suhaycore" | "dan" | "fitquest";
```

### `ExperienceEntry`
Represents a work experience or showcased engineering project in the `01 / Experience & Projects` Bento Grid and Case Study Modal.

| Field | Type | Constraints / Validation Rules |
| :--- | :--- | :--- |
| `id` | `ExperienceId` | Must be one of `"sbl-news"`, `"suhaycore"`, `"dan"`, `"fitquest"`. Maps deterministically via `EXPERIENCE_CARD_IDS` to DOM `id` (`"card-project-sbl-news"`, `"card-work-suhay"`, `"card-work-dacon"`, `"card-project-fitquest"`). |
| `title` | `string` | Non-empty display title (e.g., `"SBL News — AI-Powered Sports-Science Research Hub"`). |
| `role` | `string` | Role title (e.g., `"Full-Stack & AI Engineer (Project)"`). |
| `organization` | `string` | Organization or stack subtitle. |
| `dateRange` | `string` | Timeframe label (e.g., `"2026"`). |
| `location` | `string` | Location or deployment context. |
| `statusBadge` | `"In UAT" \| "Shipped" \| "Android"` | Rendered in the card media header bar using Neo-Brutalist `Badge`. |
| `previewImage` | `string` | Public asset path under `/images/projects/` (e.g., `"/images/projects/sblnews.png"`). |
| `isAnimatedGif` | `boolean` | Controls `unoptimized` prop on `next/image`. |
| `impactBullets` | `string[]` | Recruiter-focused architectural impact bullets. |
| `techTags` | `string[]` | Scannable technology stack badges (`FR-002`: `Next.js 15`, `React 19`, `TypeScript`, `Tailwind CSS v4`, `Radix UI`, `Zod`, `Python`, `Google Gemini API`, `Pydantic`, `Supabase`, `PostgreSQL / pgvector`, `Vitest / pytest`, `GitHub Actions`). |
| `caseStudy` | `CaseStudyDetail` | Structured `problemSummary`, `architectureHighlights`, `securityAndData`, and `deliveryStatus`. |
| `askAiPrompt` | `string` | Pre-filled prompt passed to "Ask My Resume" drawer when visitor clicks `Ask AI about this`. |
| `bento` | `ExperienceBentoLayout` | Desktop 12-column grid layout (`colSpan`, `rowSpan`, `isFeatured`, `cardLayout`, `imageSizes`). |
| `liveUrl` | `string \| undefined` | Optional outbound live deployment URL (`"https://sbl-news.vercel.app/"` for SBL News). Rendered as an outbound action button **only** when defined (`FR-003`). |
| `githubUrl` | `string \| undefined` | Optional outbound GitHub repository URL (`"https://github.com/xZept/SBLNews"` for SBL News). Rendered as an outbound action button **only** when defined (`FR-003`). |

### Bento Grid Layout Matrix (`FR-005`)

| Row | Entry (`id`) | DOM Card ID | `colSpan` | `rowSpan` | `cardLayout` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Row 1** | `sbl-news` | `card-project-sbl-news` | `lg:col-span-7` | `lg:row-span-1` | `vertical-stack` |
| **Row 1** | `suhaycore` | `card-work-suhay` | `lg:col-span-5` | `lg:row-span-1` | `vertical-stack` |
| **Row 2** | `dan` | `card-work-dacon` | `lg:col-span-5` | `lg:row-span-1` | `vertical-stack` |
| **Row 2** | `fitquest` | `card-project-fitquest` | `lg:col-span-7` | `lg:row-span-1` | `vertical-stack` |

### `SkillNode` & `SkillCategoryGroup`
- **`SkillNode`**:
  - `id: string`
  - `label: string`
  - `pillMatchLabels: string[]` (maps pills in `SKILL_CATEGORIES` to 3D Globe nodes via `findSkillNodeForPill`)
  - `category: SkillCategoryName` (`"Languages & Core" | "Frameworks & Web" | "Data & Infrastructure" | "Engineering Practices"`)
  - `resumeUsageSummary: string`
  - `relatedExperienceIds: ExperienceId[]` (updated to include `"sbl-news"` on all SBL News technologies)
- **New/Updated Nodes for SBL News (`FR-008`)**:
  - Dedicated 3D Globe nodes added for `TypeScript` (`Languages & Core`), `Next.js / React` (`Frameworks & Web`), `Tailwind CSS` (`Frameworks & Web`), and `Gemini AI & RAG` (`Frameworks & Web`), plus existing nodes (`Python`, `PostgreSQL`, `Supabase`, `SQL`, `JavaScript`, `HTML/CSS`, `REST APIs`, `Git`, `SDLC`) updated to cross-link `"sbl-news"` and match SBL News pills (`Next.js 15`, `React 19`, `TypeScript`, `Tailwind CSS v4`, `Radix UI`, `Zod`, `Pydantic`, `Google Gemini API`, `pgvector`, `Vitest / pytest`, `GitHub Actions`).

### `MilestoneItem` (`FR-007`)
- Adds `milestone-sbl-news-2026` (`dateLabel: "2026"`, `title: "SBL News Research Hub"`) to `MILESTONE_ITEMS` while preserving `milestone-fitquest-2025`, `milestone-dacon-feb-2026`, `milestone-suhaycore-mar-2026`, and `milestone-bpsu-grad-2026`.

---

## 2. Database Schema & Migration (`apps/api/migrations/003_sbl_news_resume_constraints.sql`)

### Table: `public.resume_chunks` (PostgreSQL 18 + `pgvector`)
Per Constitutional Principle V (Git-First Database Migrations via Supabase MCP), a versioned migration `apps/api/migrations/003_sbl_news_resume_constraints.sql` updates the table-level `CHECK` constraints on `public.resume_chunks`:

| Column | Type | Updated Constraint |
| :--- | :--- | :--- |
| `id` | `UUID PRIMARY KEY` | `DEFAULT gen_random_uuid()` |
| `chunk_key` | `TEXT NOT NULL UNIQUE` | Unique key (e.g., `'project-sbl-news'` for SBL News in `docs/resume.md`) |
| `section` | `TEXT NOT NULL` | e.g., `'Projects - SBL News'` |
| `badge_label` | `TEXT NOT NULL` | `CHECK (badge_label IN ('[Work: Orani Suhay Foundation]', '[Work: DACON Corp]', '[Project: SBL News]', '[Project: FitQuest]', '[Education: BPSU]', '[Certifications]'))` |
| `target_section_id` | `TEXT NOT NULL` | `CHECK (target_section_id IN ('experience', 'about', 'skills', 'education', 'certifications', 'contact'))` |
| `target_card_id` | `TEXT NOT NULL` | e.g., `'card-project-sbl-news'` |
| `project_id` | `TEXT NULL` | `CHECK (project_id IN ('suhaycore', 'dan', 'sbl-news', 'fitquest') OR project_id IS NULL)` |
| `content` | `TEXT NOT NULL` | `CHECK (char_length(btrim(content)) > 0)` |
| `metadata` | `JSONB NOT NULL` | `DEFAULT '{}'::jsonb` |
| `embedding` | `extensions.vector(768) NOT NULL` | 768-dim `gemini-embedding-2` embedding indexed by `idx_resume_chunks_embedding_hnsw` |

---

## 3. Backend FastAPI Pydantic 2.14.3 Models (`backend/app/schemas/ask_resume.py`)

### Updated Literal Types
```python
ProjectContextId = Literal["sbl-news", "suhaycore", "dan", "fitquest"]

ResumeSectionName = Literal[
    "Summary",
    "Work Experience - Orani Suhay Foundation",
    "Work Experience - DACON Corporation",
    "Projects - SBL News",
    "Projects - FitQuest",
    "Education",
    "Certifications",
    "Skills",
]

CitationBadgeLabel = Literal[
    "[Work: Orani Suhay Foundation]",
    "[Work: DACON Corp]",
    "[Project: SBL News]",
    "[Project: FitQuest]",
    "[Education: BPSU]",
    "[Certifications]",
]

TargetCardId = Literal[
    "card-work-suhay",
    "card-work-dacon",
    "card-project-sbl-news",
    "card-project-fitquest",
    "card-education-bpsu",
    "card-certifications",
]
```

### Updated `SECTION_CITATION_DEFAULTS` Entry
```python
"Projects - SBL News": (
    "[Project: SBL News]",
    "experience",
    "card-project-sbl-news",
),
```
