# Feature Specification: SBL News Cross-Portfolio Integration & Generalist Positioning

**Feature Branch**: `007-sbl-news-integration`  
**Created**: 2026-11-29  
**Status**: Draft  
**Input**: User description: "use the handoff summary at .specify/assessments/sbl-news/decision.md"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Discover SBL News in Experience & Projects Bento Grid (Priority: P1)

A technical recruiter or hiring manager visits the portfolio's Experience & Projects section and sees **SBL News — AI-Powered Sports-Science Research Hub (2026)** prominently featured alongside SuhayCore, DAN (DACON), and FitQuest. The card highlights recruiter-focused engineering architecture bullets, displays SBL News's full technology stack badges, opens a detailed Case Study view on interaction, and provides outbound action buttons to visit the live deployment and GitHub repository.

**Why this priority**: The Experience & Projects Bento Grid is the primary proof-of-work showcase for visitors. Adding SBL News here immediately closes the visibility gap for Allen's 2026 TypeScript/Next.js and automated Python/Gemini ingestion engineering.

**Independent Test**: Can be fully tested by loading the portfolio's Experience & Projects section on desktop, tablet, and mobile viewports, verifying all four project cards render cleanly without clipping or overflow, opening the SBL News Case Study modal, and clicking its outbound links.

**Acceptance Scenarios**:

1. **Given** a visitor views the Experience & Projects Bento Grid, **When** the section renders across desktop, tablet, and mobile viewports, **Then** all four entries (SuhayCore, DAN, SBL News, and FitQuest) appear with complete content, zero text clipping, zero badge overflow, and zero horizontal page overflow.
2. **Given** a visitor inspects the SBL News card, **When** they read the card details, **Then** they see the 2026 timeframe, recruiter-focused architecture highlights, and technology badges (`Next.js 15`, `React 19`, `TypeScript`, `Tailwind CSS v4`, `Radix UI`, `Zod`, `Python`, `Google Gemini API`, `Pydantic`, `Supabase`, `PostgreSQL / pgvector`, `Vitest / pytest`, `GitHub Actions`).
3. **Given** a visitor selects the SBL News card or its Case Study trigger, **When** the Case Study view opens, **Then** it displays the full SBL News project summary, architectural highlights, preview media, and outbound action buttons for the live deployment and GitHub repository.

---

### User Story 2 - Experience Generalist Multi-Stack Positioning Across Hero, About, and Skills (Priority: P2)

A visitor reading the Hero summary, About narrative, career milestones, and interactive Skills visualizations (both the 3D Tech Globe and the Categorized Pill Table) encounters a balanced portrait of Allen as a versatile polyglot Full-Stack & AI Engineer across .NET/Blazor, Next.js/React/TypeScript, Python/FastAPI/AI pipelines, and Kotlin/Android—rather than `.NET`-exclusive framing—with SBL News (2026) integrated into the career timeline and cross-linked from relevant skill nodes.

**Why this priority**: Showcasing SBL News in isolation would leave a contradictory `.NET`-only narrative elsewhere on the page. Aligning the Hero, About, Milestones, and Skills sections ensures a cohesive generalist positioning across the entire portfolio.

**Independent Test**: Can be tested by reviewing the Hero, About, Milestones, 3D Tech Globe, and Categorized Pill Table sections, verifying updated generalist copy, confirming SBL News (2026) appears in the milestones, and confirming SBL News technologies link back to the SBL News experience entry.

**Acceptance Scenarios**:

1. **Given** a visitor reads the Hero and About sections, **When** they review the profile summary and bio, **Then** the copy presents a balanced multi-stack Full-Stack & AI Engineer narrative spanning .NET/Blazor, Next.js/React/TypeScript, Python/FastAPI/AI pipelines, and Kotlin/Android without removing existing experience or credentials.
2. **Given** a visitor views the career milestones timeline, **When** they scan the chronological entries, **Then** SBL News (2026) is included alongside existing milestones (SuhayCore, DAN/DACON, FitQuest, BPSU Education, and Certifications).
3. **Given** a visitor interacts with the 3D Tech Globe or Categorized Pill Table, **When** they inspect technologies used in SBL News, **Then** those skills include SBL News among their related experience links and maintain visual balance in the globe.

---

### User Story 3 - Query SBL News & Generalist Profile in "Ask My Resume" (Priority: P3)

A recruiter opens the "Ask My Resume" assistant and asks about SBL News's architecture, automated research ingestion, tech stack, or Allen's multi-stack experience. The assistant returns grounded answers citing `[Project: SBL News]` with a clickable citation that navigates to or highlights the SBL News entry, while continuing to answer questions about SuhayCore, DACON, FitQuest, BPSU Education, and Certifications accurately.

**Why this priority**: Recruiters actively use the conversational assistant to verify project depth. Grounding the assistant's knowledge base and citation system in SBL News ensures consistent answers across both visual browsing and conversational Q&A.

**Independent Test**: Can be tested by submitting SBL News architecture/stack queries and existing-project queries to the "Ask My Resume" assistant (in both live AI-assisted mode and local fallback mode) and verifying grounded responses with working clickable citations.

**Acceptance Scenarios**:

1. **Given** a user asks "Ask My Resume" about SBL News's architecture or technology stack, **When** the assistant responds, **Then** it provides a grounded answer citing `[Project: SBL News]` and clicking that citation navigates to or highlights the SBL News project entry.
2. **Given** the live AI retrieval service is unavailable and the assistant uses its local fallback knowledge base, **When** a user asks about SBL News or Allen's multi-stack background, **Then** the fallback still returns accurate, grounded information with `[Project: SBL News]` citations.
3. **Given** a user asks about SuhayCore, DAN/DACON, FitQuest, BPSU Education, or Certifications, **When** the assistant responds, **Then** existing answer accuracy and clickable citations remain intact without regression.

---

### Edge Cases

- What happens when a project entry does not define a live deployment URL or GitHub repository URL? Outbound action buttons for missing URLs must not render broken or dead links.
- How does the Bento Grid handle 4 cards across different screen widths (wide desktop, tablet, narrow mobile)? Cards must reflow cleanly without awkward orphan gaps, clipped badges, or horizontal scrolling.
- What happens if a user clicks a `[Project: SBL News]` citation in "Ask My Resume" while the Case Study modal or drawer is open? The navigation/scroll-and-highlight action must smoothly focus the SBL News entry without visual glitches.
- What happens if the SBL News preview image fails to load or is missing? The card/modal must render a clean fallback state within the portfolio's Neo-Brutalist Sky Blue border and surface rules.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The Experience & Projects Bento Grid MUST include **SBL News — AI-Powered Sports-Science Research Hub (2026)** alongside all existing entries (SuhayCore, DAN/DACON, FitQuest) without removing or degrading existing entries.
- **FR-002**: The SBL News entry MUST display its 2026 timeframe, recruiter-focused architecture bullets, full technology stack badges (`Next.js 15`, `React 19`, `TypeScript`, `Tailwind CSS v4`, `Radix UI`, `Zod`, `Python`, `Google Gemini API`, `Pydantic`, `Supabase`, `PostgreSQL / pgvector`, `Vitest / pytest`, `GitHub Actions`), and a Case Study modal view.
- **FR-003**: The SBL News entry MUST provide outbound action buttons for the live deployment (`https://sbl-news.vercel.app/`) and GitHub repository (`https://github.com/xZept/SBLNews`), and outbound action buttons across Experience & Project entries MUST only render when URLs are defined.
- **FR-004**: The SBL News entry MUST display the user-provided preview image (`images/projects/sblnews.png`).
- **FR-005**: The Bento Grid MUST arrange all four entries in chronological two-row asymmetric pairing on desktop—Row 1 (`SBL News` 7-column span + `SuhayCore` 5-column span) and Row 2 (`DAN` 5-column span + `FitQuest` 7-column span)—and automatically reflow/adapt card arrangement to fit tablet and mobile screen dimensions cleanly without overflow or awkward gaps.
- **FR-006**: The Hero summary, About narrative, and resume knowledge source MUST be updated from `.NET`-exclusive framing to a versatile multi-stack Full-Stack & AI Engineer narrative covering .NET/Blazor, Next.js/React/TypeScript, Python/FastAPI/AI pipelines, and Kotlin/Android.
- **FR-007**: The career milestones timeline MUST include SBL News (2026) while preserving all existing milestones, education (BPSU), and certifications.
- **FR-008**: The 3D Tech Globe and Categorized Pill Table MUST include SBL News technologies and link them to the SBL News experience entry alongside existing experience cross-links.
- **FR-009**: The "Ask My Resume" assistant (both live retrieval and local fallback) MUST support grounded answers about SBL News and Allen's generalist profile, returning clickable `[Project: SBL News]` citations without regressing existing citations (`SuhayCore`, `DACON`, `FitQuest`, `BPSU`, `Certifications`).
- **FR-010**: All new and updated UI elements MUST strictly follow the Neo-Brutalist Sky Blue visual system (`#F8FAFC` canvas, `#FFFFFF` card surfaces, `2px solid #0F172A` borders, hard `4px 4px 0px #0F172A` zero-blur offset shadows, `#38BDF8` primary accent, `#0284C7` hover accent, and zero glassmorphism or blurry drop-shadows).

### Key Entities *(include if feature involves data)*

- **Experience / Project Entry**: Represents a showcased role or project in the portfolio, with title, timeframe, summary, architectural bullet points, technology badges, optional preview media, optional outbound URLs (live deployment and source repository), and Case Study details.
- **Skill / Technology Node**: Represents a technical capability shown in the 3D Tech Globe and Categorized Pill Table, with category grouping and references to related Experience / Project Entries.
- **Resume Knowledge Chunk**: Represents an indexed segment of Allen's resume and project history used by "Ask My Resume", with text content, project/category identifier, and citation badge label.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All 4 Experience & Project entries (including SBL News with full badges, Case Study modal, and outbound links) render in the Bento Grid with 0 instances of text clipping, badge overflow, or horizontal page overflow across desktop, tablet, and mobile viewports.
- **SC-002**: 100% of Hero, About, Milestones, and Skills sections reflect Allen's multi-stack generalist positioning and cross-link SBL News alongside SuhayCore, DAN/DACON, and FitQuest, while retaining 100% of existing project, education, and certification records.
- **SC-003**: "Ask My Resume" returns grounded answers with working clickable `[Project: SBL News]` citations for SBL News architecture and stack queries in both live and fallback modes, with 0 regressions across existing SuhayCore, DACON, FitQuest, BPSU, and Certifications queries.
- **SC-004**: Automated type-checking, linting, frontend component tests, and backend validation tests pass with 0 errors and 0 warnings after all updates.

## Assumptions

- Existing portfolio entries (SuhayCore, DAN/DACON, FitQuest, BPSU Education, and Certifications) remain accurate and only need layout/cross-link compatibility updates, not content removal.
- The external SBL News repository and live deployment are already hosted or managed separately and require no changes as part of this portfolio update.
- Visitors access the portfolio on modern desktop, tablet, and mobile browsers with standard viewport widths.
