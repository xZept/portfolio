# Concept: SBL News Bento Grid Showcase & RAG Knowledge Sync

- **Slug**: sbl-news
- **Created**: 2026-11-29T17:42:35+08:00
- **Recommended option**: Option B — Focused Bento Card + Synchronized RAG Knowledge Entry

## Options

### Option A — Static Showcase Card Only (Smallest Thing)
- **Sketch**: Add the SBL News (2026) card, tech stack badges, case study modal content, and outbound Live/GitHub action buttons to the `01 / Experience & Projects` Bento Grid, while leaving the "Ask My Resume" RAG knowledge base, vector store, and citation system untouched.
- **Appetite**: small
- **Trade-offs**: Delivers immediate visual visibility in the projects showcase with zero backend or database changes, but fails the second core goal: visitors clicking "Ask AI about this" on the SBL News card or asking the chatbot about SBL News's stack will receive off-topic refusals or answers about unrelated projects.
- **Rabbit holes**: Hiding or special-casing the "Ask AI about this" button on a single card breaks UI consistency across the Bento Grid.

### Option B — Focused Bento Card + Synchronized RAG Knowledge Entry
- **Sketch**: Add SBL News (2026) to the `01 / Experience & Projects` Bento Grid with its recruiter-focused highlights, complete tech stack badges, case study modal view, and outbound Live/GitHub action buttons, and synchronize a dedicated SBL News project entry across the resume knowledge document, Supabase `pgvector` knowledge base, and local fallback assistant. Visitors can both inspect SBL News in the Bento Grid and ask the "Ask My Resume" drawer detailed questions about SBL News's architecture, daily Python/Gemini ingestion pipeline, and LLM failover/caching layer—receiving grounded answers with clickable `[Project: SBL News]` citations that scroll to and highlight the SBL News card.
- **Appetite**: small
- **Trade-offs**: Satisfies 100% of the stated user stories, goals, and acceptance criteria while keeping the change tightly bounded to the Experience & Projects showcase and the RAG knowledge pipeline. Requires a small versioned database constraint update and coordinated updates to the citation badge/project allowlists, while avoiding unrequested churn in other portfolio sections.
- **Rabbit holes**: Over-fragmenting SBL News into too many separate vector chunks (which could dominate top-k similarity results for general full-stack queries at the expense of SuhayCore or DACON), or placing 13 tech badges and 4 action buttons into an overly narrow desktop grid column without balancing the 12-column row geometry.

### Option C — Full Cross-Portfolio Re-Integration (Bento + RAG + Skills Globe + About Timeline)
- **Sketch**: Implement Option B plus expand the About section narrative and milestone timeline, the 3D interactive Tech Globe, and the Categorized Pill Table to add nodes and categories for every new SBL News technology (Next.js 15, React 19, TypeScript, Tailwind CSS v4, Radix UI, Zod, Vitest, etc.) cross-linked to the SBL News card.
- **Appetite**: medium
- **Trade-offs**: Creates deep cross-linking from the 3D Skills Globe and About timeline to SBL News, but significantly expands scope across components and test suites the user did not ask to modify, and risks shifting the portfolio's primary `.NET 10 / Blazor` narrative focus.
- **Rabbit holes**: Re-layouting 3D globe node distribution, rewriting biographical narrative paragraphs, and updating unrelated section tests (`skills-globe.test.tsx`, `sections-us3.test.tsx`).

## Recommendation

**Option B — Focused Bento Card + Synchronized RAG Knowledge Entry** is recommended. It directly achieves all goals and success metrics defined in `problem.md`—making SBL News discoverable in the `01 / Experience & Projects` Bento Grid with its full tech stack badges and outbound links, and enabling grounded, cited answers in the "Ask My Resume" assistant—while respecting the non-goals by preserving existing project cards, existing RAG chunks, and the Neo-Brutalist Sky Blue visual system within a `small` appetite.

## Out of Scope (for the recommended option)

- Altering, removing, or re-writing existing Experience & Project entries (SuhayCore, DAN/DACON, FitQuest) or their existing RAG knowledge chunks.
- Modifying the Hero headline/bio, About narrative/timeline milestones, 3D Skills Globe/Categorized Pill Table, Education, or Certifications sections.
- Modifying the SBL News project itself or its external repository.
- Introducing any visual styles outside the Neo-Brutalist Sky Blue token system.

## Assumptions to Validate

- Exact target URLs for SBL News's live deployment and GitHub repository will be provided during specification/clarification (or outbound buttons will be conditionally rendered when URLs are present).
- A preview image for SBL News (`frontend/public/images/projects/sbl-news.png` or equivalent) will be supplied or generated for the card's 16:9 media stage.
- The 12-column Bento Grid desktop layout for 4 cards (SuhayCore, DAN, FitQuest, SBL News) will use column spans that prevent text clipping or badge crowding across desktop, tablet, and mobile viewports.
- The connected Supabase instance is accessible via the Supabase MCP server and embedding seed script to apply the versioned constraint migration and upsert the `gemini-embedding-2` vector chunk.
