# IndustryPath

**Understand the Industry. Navigate Your Career. Prepare for the Future.**

IndustryPath is an AI-powered Industry & Career Intelligence Platform built for Malaysian university students, fresh graduates, and early-career professionals exploring the **Data Science, Data Analytics & Artificial Intelligence** industry.

Rather than acting as another job board, CV builder, or generic chatbot, IndustryPath functions as **one connected intelligence system** linking verified industry developments, structured future scenarios, occupational task evolution, skill requirements, official professional communities, and personalized career roadmaps.

---

## Problem Statement

Malaysian students and fresh graduates entering the Data & AI field face four structural barriers:

1. **Fragmented, Disconnected Information:** Policy announcements (e.g., Malaysia's National AI Office, PDPA Amendment Act 2024), hyperscaler investments (AWS, Google, Microsoft Malaysia), labour reports (TalentCorp, PIKOM, DOSM), and career advice live in separate silos—making it hard to see how macro shifts affect entry-level roles.
2. **Hype Over Evidence:** Online career content routinely blurs verified facts with speculative AI predictions, causing learners to chase hype tools while neglecting production fundamentals like SQL, data modeling, and data governance.
3. **Unclear Role Boundaries:** Students struggle to distinguish daily realities across adjacent roles (*Data Analyst vs. BI Analyst vs. Data Scientist vs. Data Engineer vs. ML Engineer vs. AI Engineer*) and how generative AI reshapes each role's tasks.
4. **Unrealistic Learning Plans:** Generic study checklists rarely account for a learner's actual education stage, existing skills, weekly study hours, or Malaysian enterprise requirements.

---

## Core Innovation: The 7-Step Intelligence Connection Engine

Every industry signal in IndustryPath can be traced end-to-end across all five platform modules:

```text
Industry Signal (Verified Source)
  → Industry Impact (Affected Malaysian Segments)
    → Future Scenario (Horizon, Confidence & Uncertainties)
      → Occupational Impact (Task Shifts Across 6 Roles)
        → Skill Impact (Rising & Evolving Capabilities)
          → Professional Communities (Official External Ecosystems)
            → Personal Roadmap Recommendation (Actionable Milestones)
```

Every connection is grounded in curated sources or explicitly labeled as an **Analytical Hypothesis** or **Hypothetical Future Scenario**.

---

## Key Features

### 1. Unified Overview Workspace
- Interactive **Target Career Focus Switcher** that tailors displayed Malaysia signals, recommended communities, and roadmap shortcuts to any of the six core roles.
- Visual **5-Module Connected System Bar** and cross-role **AI-Era Skill Shift Chart** (Recharts).
- Live global cross-module search (`⌘K` / `Ctrl+K`) across signals, scenarios, roles, skills, communities, and sources.

### 2. Module 1 — Industry Intelligence
- **Evidence-Linked Malaysia Signals & News:** Each item provides Summary, *Why It Matters* for Malaysia, Affected Industry Segments, Occupational Implications, Related Skills, Publisher Metadata, Original Source URL, and a **Trace Full Impact** drawer trigger.
- **Malaysia Data & AI Evolution Timeline (2015–2026),** Industry Landscape Segments (Banking/FinTech, Hyperscale Cloud, E-Commerce/Telco, Penang Semiconductor/E&E, GLCs/GovTech), Key Institutions, Major Technologies, and Challenges & Opportunities.

### 3. Module 2 — Future Intelligence
- Strict epistemic separation between **Verified Facts**, **Evidence-Based Analysis**, and **Hypothetical Future Scenarios**.
- Filterable multi-horizon scenarios (`Near-Term 1–2 Years`, `Medium-Term 3–5 Years`, `Long-Term 5+ Years`) with supporting evidence links, occupational effects, skill implications, and explicit **Confidence & Uncertainty Disclosures**.
- Coverage of Malaysian regulatory and economic shifts including the **Personal Data Protection (Amendment) Act 2024** and **National AI Office (NAIO)**.

### 4. Module 3 — Career & Skills Intelligence
- Comprehensive dossiers for all **6 Initial Occupations**:
  1. Data Analyst
  2. Business Intelligence Analyst
  3. Data Scientist
  4. Data Engineer
  5. Machine Learning Engineer
  6. AI Engineer
- Includes daily tasks, responsibilities, prioritized technical & soft skills, tool stacks, Malaysia hiring hubs/sectors, 4-stage career progression ladders, **AI-Era Task Transformation** (*Tasks Assisted/Automated* vs. *Tasks Expanding in Value*), and an interactive **Side-by-Side Role Comparator**.
- **Salary Transparency:** Explicitly discloses when standardized official Malaysian salary benchmarks are unavailable rather than fabricating figures, directing users to official publishers (PIKOM, TalentCorp, MYFutureJobs).

### 5. Module 4 — Professional Communities & Opportunities
- Curated discovery directory of verified Malaysian and global communities (GDG Kuala Lumpur, GDG on Campus Malaysia, AWS User Groups Malaysia, Kaggle, Python Malaysia / PyCon MY, PIKOM, MyMahir, MDEC, Women in Tech Malaysia, OpenDOSM).
- Strictly an informational discovery resource linking directly to official external websites (no event ticketing, mentor marketplace, or recruiting).

### 6. Module 5 — Personal Roadmap
- Collects education level, target occupation, self-reported existing skills, experience, career objective, weekly study hours, and preferred learning approach—with **One-Click Malaysian Learner Quick-Start Templates**.
- Generates a grounded, Malaysia-relevant development plan with explicit **Self-Reported Assessment Disclaimer**, prioritized skill gaps, practical portfolio projects (e.g., using OpenDOSM open datasets), matched communities, and persistent **Milestone Progress Tracking** saved to PostgreSQL.

### 7. Grounded Contextual AI Assistant & Source Governance
- Context-aware AI advisor powered by server-side retrieval over the curated PostgreSQL knowledge corpus + Gemini Interactions API (`@google/genai`).
- Returns answers with verified clickable citations mapped strictly to database source codes (preventing fabricated URLs), an explicit evidence/uncertainty note, and direct links to connected modules.
- Full **Verified Source & Provenance Registry** accessible in **Profile & Sources** displaying publisher, publication date, retrieval date, geographic relevance, evidence type, and licensing boundaries.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 19, TypeScript, Vite 8, Tailwind CSS v4, Lucide Icons, Recharts |
| **Backend API** | Express.js (TypeScript via `tsx`), Zod input validation |
| **Database & ORM** | PostgreSQL (Cloud SQL) with Drizzle ORM (`drizzle-orm`, `pg`) |
| **Authentication** | Firebase Authentication (Google Sign-In) + `firebase-admin` server-side Bearer ID token verification |
| **AI & Grounded Retrieval** | `@google/genai` SDK (Interactions API, server-side only, stateless `store: false`) with hybrid corpus retrieval |
| **Typography** | Plus Jakarta Sans (Display), DM Sans (Body), IBM Plex Mono (Tabular Data & Citations) |

---

## Architecture & Project Structure

```text
├── server.ts                          # Express server, API routes, Vite dev middleware
├── src/
│   ├── App.tsx                        # Workspace shell, navigation, auth sync, drawers
│   ├── data/
│   │   └── malaysiaDataAiSeed.ts      # Curated Malaysia Data & AI verified knowledge corpus
│   ├── db/
│   │   ├── schema.ts                  # 12 normalized PostgreSQL tables (Drizzle ORM)
│   │   ├── drizzle.config.ts          # Drizzle Kit PostgreSQL configuration
│   │   ├── index.ts                   # Lazy pg.Pool connection manager
│   │   └── repository.ts              # Idempotent seeding, queries, Connection Engine resolver
│   ├── lib/
│   │   ├── firebase.ts                # Client Firebase Auth + Bearer authFetch helper
│   │   └── firebase-admin.ts          # Server-side Firebase ID token verifier
│   ├── middleware/
│   │   └── auth.ts                    # requireAuth & optionalAuth Express middleware
│   ├── server/
│   │   └── geminiService.ts           # Grounded RAG Q&A & Personalized Roadmap synthesis
│   ├── components/                    # ConnectionTraceDrawer, AiAssistantDrawer, GlobalSearchModal
│   ├── views/                         # Overview + 5 Core Modules + Profile & Source Governance
│   └── types/intelligence.ts          # Shared TypeScript domain interfaces
```

### Core PostgreSQL Tables (`src/db/schema.ts`)
- **Intelligence Graph:** `markets`, `industries`, `sources`, `industry_signals`, `future_scenarios`, `occupations`, `communities`, `intelligence_links`
- **User & Personalization State:** `users`, `roadmaps`, `roadmap_progress`, `assistant_messages`

---

## API Endpoints Overview

- **Public Intelligence APIs:**
  - `GET /api/intelligence/overview` — Aggregated cross-module overview payload
  - `GET /api/intelligence/industry` — Landscape, timeline, orgs, tech, and evidence-linked signals
  - `GET /api/intelligence/future` — Trends, regulatory shifts, scenarios, risks & opportunities
  - `GET /api/intelligence/occupations` — Six occupations with cross-linked signals & communities
  - `GET /api/intelligence/communities` — Verified professional communities directory
  - `GET /api/intelligence/connections/:signalSlug` — 7-step Intelligence Connection Engine trace
  - `GET /api/intelligence/sources` — Full auditable source provenance registry
  - `GET /api/intelligence/search?q=` — Cross-module full-text search
- **Authenticated User & AI APIs (`Authorization: Bearer <Firebase ID Token>`):**
  - `GET /api/profile` & `PUT /api/profile` — Sync and update private career preferences
  - `GET /api/roadmap` & `POST /api/roadmap/generate` — Load or generate personalized Malaysia roadmaps
  - `PATCH /api/roadmap/:roadmapId/milestones/:milestoneId` — Persist milestone completion status
  - `GET /api/assistant/history` & `POST /api/assistant/query` — Grounded contextual AI advisor

---

## Local Setup & Running Instructions

### Prerequisites
- **Node.js** `>= 20`
- **PostgreSQL** instance (e.g., Google Cloud SQL for PostgreSQL or local PostgreSQL)
- **Gemini API Key** (`GEMINI_API_KEY`)
- **Firebase Web Config** (`firebase-applet-config.json` in the project root with Google Auth enabled)

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and populate the required server environment variables:

```env
GEMINI_API_KEY="your_gemini_api_key"
APP_URL="http://localhost:3000"

# PostgreSQL connection parameters
SQL_HOST="localhost"
SQL_DB_NAME="industrypath"
SQL_USER="your_app_db_user"
SQL_PASSWORD="your_app_db_password"

# Used by Drizzle Kit when pushing schema changes
SQL_ADMIN_USER="your_admin_db_user"
SQL_ADMIN_PASSWORD="your_admin_db_password"
```

### 3. Push Database Schema
```bash
npx drizzle-kit push --config=src/db/drizzle.config.ts
```
*(The curated Malaysia Data & AI knowledge base seeds automatically and idempotently on first API request.)*

### 4. Run in Development
```bash
npm run dev
```
The full-stack Express + Vite application starts on **`http://localhost:3000`**.

### 5. Typecheck & Production Build
```bash
npm run lint
npm run build
NODE_ENV=production npm start
```

---

## Security & Data Trust Highlights

- **Server-Side Secret Isolation:** `GEMINI_API_KEY` and all PostgreSQL credentials exist exclusively on the Node.js server and are never exposed to client bundles.
- **Cryptographic Auth & Resource Scoping:** Protected routes verify Firebase ID tokens server-side and enforce ownership checks so user profiles, roadmaps, and chat history remain strictly private.
- **Parameterized Queries & Input Validation:** All database interactions use Drizzle ORM parameterized queries, and all write endpoints validate payloads with Zod schemas.
- **Epistemic Integrity:** No fabricated salaries, statistics, or source URLs; every AI citation is mapped server-side against the verified `sources` table.

---

## Future Roadmap

- **Language Expansion:** Full **Bahasa Melayu** localization alongside English.
- **Multi-Industry & ASEAN Expansion:** Extending the modular `markets` and `industries` schema to additional Malaysian priority sectors (Semiconductor/E&E, Green Economy, FinTech, Digital Health) and neighboring ASEAN markets.
- **Live Data Ingestion Pipelines:** Automated editorial ingestion workflows for MDEC, DOSM OpenDOSM API, and TalentCorp MyMahir releases.
