# Problem Definition: Unrepresented 2026 Full-Stack & AI Project (SBL News)

- **Slug**: sbl-news
- **Created**: 2026-11-29T17:40:11+08:00
- **Inputs used**: intake.md, research.md

## Problem Statement

Technical recruiters and hiring managers evaluating Allen James Laxamana's portfolio currently see no representation of his 2026 **SBL News** project—neither in the `01 / Experience & Projects` showcase nor in the "Ask My Resume" assistant—leaving his modern full-stack TypeScript and automated AI ingestion engineering unrepresented when visitors review his work or ask project-specific questions.

## Affected Users & Stakeholders

- **Users**:
  - **Technical recruiters & hiring managers** — Unable to discover SBL News in the Experience & Projects showcase or get grounded, cited answers about it when querying the portfolio assistant.
  - **Engineering leads / interviewers** — Lack quick visibility into Allen's full-stack Next.js/React/TypeScript, automated Python ingestion, and LLM failover/caching experience during technical screening.
- **Stakeholders**:
  - **Portfolio owner (Allen James Laxamana)** — Decision maker and sole maintainer whose 2026 full-stack and AI engineering breadth is under-represented until SBL News is integrated without disrupting existing entries.

## Goals

- Surface SBL News (2026) accurately and scannably alongside FitQuest, SuhayCore, and DACON in the portfolio showcase while preserving all existing entries and visual consistency.
- Enable the "Ask My Resume" assistant to answer recruiter questions about SBL News's purpose, architecture, and tech stack with grounded source citations while preserving existing answers for SuhayCore, DACON, FitQuest, BPSU, and certifications.
- Maintain existing build, type-safety, lint, validation, and visual-system standards across the portfolio monorepo.

## Non-Goals

- Replacing, removing, or re-ranking existing Experience & Project entries (SuhayCore, DAN/DACON, FitQuest) or altering their existing RAG knowledge chunks.
- Changing the portfolio's Neo-Brutalist Sky Blue visual system or introducing unapproved styling patterns.
- Building new standalone features for SBL News itself or modifying the SBL News repository.
- Modifying the portfolio's primary hero positioning away from `.NET / Full-Stack Developer` unless explicitly requested later.

## Success Metrics

- **Portfolio visibility**: SBL News appears in the `01 / Experience & Projects` section alongside all 3 existing entries (baseline: 3 entries visible; SBL News absent).
- **Responsive layout integrity**: Zero text clipping, media overflow, or horizontal page overflow across desktop, tablet, and mobile viewports (baseline: 0 overflow defects on existing 3-card grid).
- **Grounded assistant coverage**: Recruiter queries about SBL News features or tech stack return grounded responses with accurate source citations rather than off-topic refusals or fallback to unrelated projects (baseline: 0 SBL News chunks in knowledge base; queries without SBL News context risk guardrail refusal or unrelated fallback).
- **Non-regression of existing entries**: Existing queries for SuhayCore, DACON/DAN, FitQuest, BPSU, and certifications continue to return accurate grounded answers and citations (baseline: passing backend validation and frontend tests).
- **Quality gate pass rate**: 100% pass with zero errors and zero warnings across TypeScript, linting, and backend schema validation checks (baseline: passing on current `main`).

## Cost of Inaction

If nothing is done, recruiters reviewing the portfolio will remain unaware of Allen's 2026 Next.js/React/TypeScript, `pgvector` hybrid search, and automated Python/Gemini pipeline work, and visitors asking the portfolio assistant about SBL News will receive incomplete or refusal responses—forcing manual explanation outside the portfolio.

## Open Questions

- [NEEDS CLARIFICATION: What are the exact live deployment URL and GitHub repository URL for SBL News to wire into the outbound action buttons?]
- [NEEDS CLARIFICATION: What preview image asset should SBL News use in `frontend/public/images/projects/` (e.g., an existing screenshot path to copy in, or a newly created Neo-Brutalist architecture preview image)?]
- [NEEDS CLARIFICATION: Where should SBL News be positioned relative to SuhayCore, DAN, and FitQuest, and how should desktop grid spans be balanced?]
- [NEEDS CLARIFICATION: Should SBL News's technologies also be reflected in the Skills section and About timeline, or remain scoped strictly to Experience & Projects and the "Ask My Resume" knowledge base?]
