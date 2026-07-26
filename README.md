<div align="center">

# ⚡ LeadPilot

### The Open-Source AI Revenue OS

**Capture → Qualify → Engage → Convert → Manage — one autonomous pipeline from first click to closed deal.**

LeadPilot isn't a CRM with an AI feature bolted on. It's a ground-up revenue operating system where an LLM sits in the critical path of every lead — scoring, summarizing, drafting outreach, and triggering downstream automation without a human touching a keyboard.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Prisma](https://img.shields.io/badge/Prisma-5.9-2D3748?logo=prisma&logoColor=white)](https://www.prisma.io/)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)
[![n8n](https://img.shields.io/badge/n8n-Automation-EA4B71?logo=n8n&logoColor=white)](https://n8n.io/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)

[Live Demo](#-screenshots) · [Quick Start](#-local-development) · [Architecture](#-architecture) · [Roadmap](#-project-roadmap) · [Contributing](#-contributing)

</div>

---

## 📖 Overview

Most "AI CRMs" are a spreadsheet with a chatbot glued on top. **LeadPilot is different** — it's engineered as a revenue *operating system*: a set of composable services (capture, AI qualification, workflow automation, notification, pipeline management) that operate autonomously on every lead that enters the system.

A lead lands via the public intake form → is persisted to Postgres → handed to an LLM (Groq/Llama 3.3 70B, OpenAI-compatible) for structured qualification → scored, segmented, and summarized → routed through n8n for downstream automation → the sales team gets a Slack alert and an AI-drafted follow-up email, ready to send, before they've finished their coffee.

Everything is typed end-to-end (TypeScript front-to-back), containerized, and built to be forked, extended, and self-hosted.

> **Status:** Phase 1 (core platform) is complete and running. Phase 2 (AI qualification + automation) is live. Phases 3–4 (multi-tenant, integrations marketplace) are in active development — see the [Roadmap](#-project-roadmap).

---

## 🖼️ Screenshots

<div align="center">

| Landing Page | Dashboard |
|:---:|:---:|
| ![Landing page screenshot placeholder](./docs/screenshots/landing.png) | ![Dashboard screenshot placeholder](./docs/screenshots/dashboard.png) |

| Lead Pipeline (Kanban) | AI Qualification Panel |
|:---:|:---:|
| ![Pipeline screenshot placeholder](./docs/screenshots/pipeline.png) | ![AI panel screenshot placeholder](./docs/screenshots/ai-panel.png) |

</div>

> Drop real screenshots/GIFs in `docs/screenshots/` and update the paths above.

---

## ✨ Core Features

<table>
<tr>
<td width="33%" valign="top">

### 🎯 Capture
- Public-facing lead intake form
- Field-level server validation (`express-validator`)
- Company, budget, service-interest, and message capture
- Zero-friction embed-ready form page

</td>
<td width="33%" valign="top">

### 🧠 Qualify
- LLM-powered lead scoring (0–100)
- Industry & company-size classification
- Budget-tier and urgency detection
- Structured pain-point extraction
- Auto-generated executive summary

</td>
<td width="33%" valign="top">

### 🚀 Engage
- AI-drafted, human-sounding follow-up emails
- n8n webhook fan-out for custom workflows
- Real-time Slack alerts on hot leads
- Full activity timeline per lead

</td>
</tr>
<tr>
<td width="33%" valign="top">

### 💰 Convert
- Visual pipeline: `NEW → QUALIFIED → CONTACTED → PROPOSAL_SENT → WON/LOST`
- One-click status transitions
- Score-based lead prioritization
- Search & multi-filter lead views

</td>
<td width="33%" valign="top">

### 📊 Manage
- Live dashboard with pipeline stats
- Per-lead detail view with AI insights
- Paginated, filterable lead directory
- Audit-friendly activity log (who/what/when)

</td>
<td width="33%" valign="top">

### 🏗️ Platform
- 100% TypeScript, strict mode
- Dockerized, one-command bring-up
- Health-checked services
- Clean layered backend architecture

</td>
</tr>
</table>

---

## 🏛️ Architecture

```mermaid
flowchart TB
    subgraph Client["🌐 Client Layer"]
        LP["Landing Page<br/>React + Vite"]
        SF["Submit Lead Form"]
        DB_UI["Dashboard / Pipeline UI"]
    end

    subgraph API["⚙️ Backend API — Express + TypeScript"]
        RT["Routes"]
        CT["Controllers"]
        SV["Services Layer"]
        RT --> CT --> SV
    end

    subgraph Data["🗄️ Data Layer"]
        PG[("PostgreSQL 16")]
        PR["Prisma ORM"]
        PR --> PG
    end

    subgraph AI["🤖 AI Pipeline"]
        GQ["Groq API<br/>Llama 3.3 70B"]
    end

    subgraph Automation["🔗 Automation Layer"]
        N8N["n8n Workflows"]
        SLK["Slack Webhook"]
    end

    LP -->|browse| Client
    SF -->|POST /api/leads| RT
    DB_UI -->|GET /api/leads*| RT

    SV -->|CRUD| PR
    SV -->|qualify + draft| GQ
    SV -->|trigger webhook| N8N
    N8N -->|notify| SLK
    SV -.->|activity log| PR

    style Client fill:#1e293b,stroke:#38bdf8,color:#fff
    style API fill:#1e293b,stroke:#a78bfa,color:#fff
    style Data fill:#1e293b,stroke:#34d399,color:#fff
    style AI fill:#1e293b,stroke:#f472b6,color:#fff
    style Automation fill:#1e293b,stroke:#fbbf24,color:#fff
```

<details>
<summary><b>Request lifecycle for a new lead</b></summary>

```mermaid
sequenceDiagram
    actor V as Visitor
    participant FE as Frontend (React)
    participant API as Backend API
    participant DB as PostgreSQL
    participant AI as Groq (LLM)
    participant N8N as n8n
    participant SL as Slack

    V->>FE: Submits lead form
    FE->>API: POST /api/leads
    API->>DB: INSERT lead (status = NEW)
    API->>DB: log Activity: LEAD_CREATED
    API->>AI: qualifyLead(lead)
    AI-->>API: { score, industry, painPoints, ... }
    API->>DB: UPDATE lead with AI fields
    API->>DB: log Activity: AI_QUALIFIED
    API->>AI: generateEmailDraft(lead, qualification)
    AI-->>API: draft email body
    API->>DB: UPDATE lead.emailDraft
    API->>DB: log Activity: EMAIL_DRAFTED
    API->>N8N: POST webhook (lead-qualification)
    N8N->>SL: Post formatted alert
    API->>DB: log Activity: SLACK_NOTIFIED
    API-->>FE: 201 Created (lead + activities)
```

</details>

---

## 🧰 Technology Stack

<table>
<tr><th>Layer</th><th>Technology</th><th>Why</th></tr>
<tr>
<td><b>Frontend</b></td>
<td>React 18 · TypeScript · Vite · Tailwind CSS · React Router · React Hot Toast · Lucide Icons</td>
<td>Fast HMR, type-safe components, utility-first styling for rapid iteration</td>
</tr>
<tr>
<td><b>Backend</b></td>
<td>Node.js · Express · TypeScript · express-validator · Morgan</td>
<td>Predictable layered architecture (routes → controllers → services), minimal overhead</td>
</tr>
<tr>
<td><b>Database</b></td>
<td>PostgreSQL 16 · Prisma ORM</td>
<td>Relational integrity for pipeline state + type-safe generated client</td>
</tr>
<tr>
<td><b>AI</b></td>
<td>Groq API (Llama 3.3 70B Versatile) — OpenAI SDK-compatible</td>
<td>Near-instant inference, JSON-mode structured output, generous free tier</td>
</tr>
<tr>
<td><b>Automation</b></td>
<td>n8n (self-hosted) · Slack Incoming Webhooks</td>
<td>No-code workflow fan-out so non-engineers can extend automations visually</td>
</tr>
<tr>
<td><b>Infra</b></td>
<td>Docker · Docker Compose</td>
<td>One-command, reproducible multi-service bring-up for dev and prod parity</td>
</tr>
</table>

---

## 📁 Folder Structure

```
leadpilot/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma          # Lead + Activity models, enums
│   ├── src/
│   │   ├── controllers/           # HTTP layer — request/response shaping
│   │   │   └── leadController.ts
│   │   ├── routes/                # Express routers + validation rules
│   │   │   └── leads.ts
│   │   ├── services/               # Business logic — the actual "brains"
│   │   │   ├── leadService.ts      # CRUD + pipeline orchestration
│   │   │   ├── aiService.ts        # Groq qualification + email drafting
│   │   │   ├── n8nService.ts       # Webhook dispatch
│   │   │   ├── slackService.ts     # Slack notifications
│   │   │   └── activityService.ts  # Timeline/audit logging
│   │   ├── middleware/
│   │   │   └── errorHandler.ts     # Centralized error handling
│   │   ├── lib/
│   │   │   └── prisma.ts           # Prisma client singleton
│   │   ├── types/                  # Shared backend TypeScript types
│   │   └── index.ts                # Express app entry point
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── pages/                  # Route-level views
│   │   │   ├── LandingPage.tsx
│   │   │   ├── SubmitLeadPage.tsx
│   │   │   ├── DashboardPage.tsx
│   │   │   ├── LeadsPage.tsx
│   │   │   ├── LeadDetailPage.tsx
│   │   │   └── PipelinePage.tsx
│   │   ├── components/
│   │   │   ├── landing/            # Marketing site sections
│   │   │   ├── layout/             # App shell, sidebar
│   │   │   ├── leads/              # LeadTable, AIPanel, ActivityTimeline...
│   │   │   └── ui/                 # StatCard, ScoreRing, Badge, Spinner...
│   │   ├── hooks/                  # useLeads, useLead, useStats
│   │   ├── api/                    # Typed API client
│   │   └── types/                  # Shared frontend types + constants
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml               # postgres · backend · frontend · n8n
├── .env.example
└── README.md
```

---

## 🧭 Feature Breakdown by Phase

<table>
<tr><th>Phase</th><th>Theme</th><th>Deliverables</th><th>Status</th></tr>
<tr>
<td align="center"><b>1</b></td>
<td><b>Foundation</b></td>
<td>Docker Compose stack · PostgreSQL + Prisma schema · REST CRUD API · Layered backend architecture · Health checks</td>
<td>✅ Complete</td>
</tr>
<tr>
<td align="center"><b>2</b></td>
<td><b>AI & Automation</b></td>
<td>Groq LLM lead qualification · Structured scoring/segmentation · AI email drafting · n8n webhook integration · Slack alerts · Activity timeline</td>
<td>✅ Complete</td>
</tr>
<tr>
<td align="center"><b>3</b></td>
<td><b>Revenue Console</b></td>
<td>Marketing landing page · Public intake form · Dashboard with live stats · Kanban-style pipeline board · Lead detail + AI insight panel · Search/filter/pagination</td>
<td>✅ Complete</td>
</tr>
<tr>
<td align="center"><b>4</b></td>
<td><b>Enterprise Revenue OS</b></td>
<td>Auth & multi-tenant workspaces · Role-based access control · Integrations marketplace (CRM/email/calendar) · Usage analytics & reporting · Billing & plans · Public API + webhooks for third parties</td>
<td>🔲 In Progress</td>
</tr>
</table>

---

## 🔄 System Workflow

```mermaid
stateDiagram-v2
    [*] --> NEW: Lead submitted
    NEW --> QUALIFIED: AI scoring complete
    QUALIFIED --> CONTACTED: Sales rep reaches out
    CONTACTED --> PROPOSAL_SENT: Proposal delivered
    PROPOSAL_SENT --> WON: Deal closed
    PROPOSAL_SENT --> LOST: Deal declined
    CONTACTED --> LOST: No response / disqualified
    WON --> [*]
    LOST --> [*]
```

Every transition is written to the `Activity` table, giving each lead a fully auditable timeline — from first submission to closed-won.

---

## 🗄️ Database Overview

LeadPilot uses **PostgreSQL** via **Prisma ORM** with two core models:

```mermaid
erDiagram
    LEAD ||--o{ ACTIVITY : has
    LEAD {
        string id PK
        string name
        string email UK
        string company
        string website
        string budget
        string country
        string serviceInterest
        text message
        enum status
        int leadScore
        string industry
        string companySize
        string budgetCategory
        string urgency
        string[] painPoints
        string recommendedService
        text aiSummary
        text emailDraft
        datetime createdAt
        datetime updatedAt
    }
    ACTIVITY {
        string id PK
        string leadId FK
        enum type
        string message
        json metadata
        datetime createdAt
    }
```

- **`Lead`** — core CRM record, enriched in-place with AI-derived fields after qualification runs.
- **`Activity`** — append-only event log (`LEAD_CREATED`, `AI_QUALIFIED`, `STATUS_UPDATED`, `EMAIL_DRAFTED`, `SLACK_NOTIFIED`) that powers the timeline UI and provides a full audit trail.

---

## 🤖 AI Pipeline

LeadPilot uses **Groq's OpenAI-compatible API** running **Llama 3.3 70B Versatile** for two structured tasks:

1. **Qualification** — the model receives the raw lead payload and returns strict JSON (`response_format: json_object`) with:
   - `leadScore` (0–100, clamped server-side)
   - `industry`, `companySize`, `budgetCategory`, `urgency`
   - `painPoints[]`, `recommendedService`, `aiSummary`

2. **Email Drafting** — using the qualification output as context, the model writes a sub-180-word, human-sounding follow-up email with a discovery-call CTA — no generic openers, no boilerplate.

> **Why Groq?** OpenAI-compatible SDK (drop-in swap), sub-second inference on 70B-class models, and a free tier generous enough to run a real pipeline without a credit card. Swapping back to OpenAI/Anthropic is a one-line `baseURL` change in `aiService.ts`.

---

## 🔌 Integrations

| Integration | Purpose | Status |
|---|---|---|
| **Groq (Llama 3.3 70B)** | Lead scoring & email generation | ✅ Live |
| **n8n** | Custom workflow automation (CRM sync, enrichment, routing) | ✅ Live |
| **Slack** | Real-time hot-lead alerts via Incoming Webhooks | ✅ Live |
| **HubSpot / Salesforce** | Bi-directional CRM sync | 🔲 Roadmap |
| **Calendly / Cal.com** | Auto-embed booking links in AI email drafts | 🔲 Roadmap |
| **Stripe** | Usage-based billing for multi-tenant plans | 🔲 Roadmap |

---

## 📡 API Overview

Base URL: `http://localhost:4000/api`

<details open>
<summary><b>Leads</b></summary>

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/leads/stats` | Dashboard aggregate statistics |
| `GET` | `/leads` | List leads (paginated, filterable) |
| `POST` | `/leads` | Create a new lead → triggers AI pipeline |
| `GET` | `/leads/:id` | Get a lead with full activity timeline |
| `PATCH` | `/leads/:id/status` | Update pipeline status |
| `DELETE` | `/leads/:id` | Delete a lead |

**Query parameters — `GET /leads`**

| Param | Type | Description |
|---|---|---|
| `page` | `number` | Page number (default `1`) |
| `limit` | `number` | Results per page (default `10`) |
| `status` | `string` | Filter by pipeline status |
| `search` | `string` | Search name / email / company |
| `minScore` / `maxScore` | `number` | Filter by AI lead score range |

</details>

<details>
<summary><b>System</b></summary>

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/health` | Liveness/readiness probe — `{ status: "ok", timestamp }` |

</details>

---

## 🔐 Environment Variables

```bash
cp .env.example .env
```

| Variable | Description | Required |
|---|---|:---:|
| `POSTGRES_DB` / `POSTGRES_USER` / `POSTGRES_PASSWORD` | Database credentials (Docker) | ✅ |
| `DATABASE_URL` | Postgres connection string | ✅ |
| `PORT` | Backend port (default `4000`) | |
| `FRONTEND_URL` | CORS-allowed origin | |
| `JWT_ACCESS_SECRET` | Signs short-lived access tokens — generate with `openssl rand -hex 32` | ✅ |
| `JWT_REFRESH_SECRET` | Signs the httpOnly refresh-token cookie — generate separately from the access secret | ✅ |
| `GROQ_API_KEY` | Groq API key — [console.groq.com](https://console.groq.com), free tier | ✅ |
| `N8N_WEBHOOK_URL` | n8n webhook endpoint for lead qualification events | |
| `SLACK_WEBHOOK_URL` | Slack Incoming Webhook URL for alerts | |
| `VITE_API_URL` | Frontend → backend base URL | ✅ |

---

## 💻 Local Development

### Prerequisites
- Node.js ≥ 20
- PostgreSQL ≥ 16 (or use Docker below)
- A free [Groq API key](https://console.groq.com)

### Backend

```bash
cd backend
npm install
cp ../.env.example .env      # set DATABASE_URL to your local Postgres
npm run db:generate          # generate Prisma client
npm run db:push              # sync schema to DB
npm run dev                  # → http://localhost:4000
```

### Frontend

```bash
cd frontend
npm install
npm run dev                  # → http://localhost:3000
```

Other useful backend scripts:

```bash
npm run db:studio   # Prisma Studio — visual DB browser
npm run db:reset    # ⚠️ force-reset schema (destructive)
npm run build        # compile TypeScript → dist/
```

---

## 🐳 Docker Setup

The entire stack — **Postgres, backend, frontend, and n8n** — comes up with one command:

```bash
cp .env.example .env
docker compose up --build
```

| Service | Container | URL |
|---|---|---|
| Frontend | `leadpilot-frontend` | http://localhost:3000 |
| Backend API | `leadpilot-backend` | http://localhost:4000 |
| n8n | `leadpilot-n8n` | http://localhost:5678 |
| PostgreSQL | `leadpilot-db` | `localhost:5432` |

The backend container runs `prisma generate && prisma db push && npm run dev` on boot, so schema is always in sync with no manual migration step in dev. Postgres has a `pg_isready` healthcheck gating backend startup.

---

## 🚢 Deployment Guide

<details>
<summary><b>Production checklist</b></summary>

1. **Build backend for production**
   ```bash
   cd backend && npm run build && npm start
   ```
2. **Build frontend static bundle**
   ```bash
   cd frontend && npm run build   # outputs dist/ — serve via CDN/Nginx
   ```
3. **Database** — run `prisma migrate deploy` (not `db push`) against a managed Postgres instance (RDS, Neon, Supabase, etc.).
4. **Secrets** — inject `GROQ_API_KEY`, `SLACK_WEBHOOK_URL`, `N8N_WEBHOOK_URL`, and `DATABASE_URL` via your platform's secret manager — never commit `.env`.
5. **n8n** — run as a persistent service (Docker/Railway/Render) with `N8N_WEBHOOK_URL` pointing at your production instance and basic auth enabled.
6. **CORS** — set `FRONTEND_URL` to your production domain.
7. **Reverse proxy** — terminate TLS and route `/api/*` to the backend, everything else to the static frontend bundle.
8. **Process management** — run the backend under PM2/systemd or as a container with restart policies; wire `/health` into your load balancer's health check.

</details>

---

## 🔑 Authentication Flow

> Auth ships as part of **Phase 4** (Enterprise Revenue OS). Design target:

```mermaid
sequenceDiagram
    actor U as User
    participant FE as Frontend
    participant API as Backend
    participant DB as PostgreSQL

    U->>FE: Login (email/password or SSO)
    FE->>API: POST /api/auth/login
    API->>DB: Verify credentials
    DB-->>API: User + workspace membership
    API-->>FE: JWT (access) + refresh token (httpOnly cookie)
    FE->>API: Subsequent requests with Bearer token
    API->>API: Validate JWT + resolve tenant context
    API-->>FE: Scoped response (tenant-isolated)
```

Planned: JWT access tokens + httpOnly refresh cookies, workspace-scoped RBAC (`Owner`, `Admin`, `Member`, `Viewer`), and optional SSO (Google/Microsoft) for enterprise plans.

---

## 🏢 Multi-Tenant Architecture

> Design target for Phase 4 — current schema is single-tenant.

```mermaid
flowchart LR
    subgraph T1["Tenant A Workspace"]
        L1[Leads]
        U1[Users]
    end
    subgraph T2["Tenant B Workspace"]
        L2[Leads]
        U2[Users]
    end
    subgraph Shared["Shared Infrastructure"]
        API["Backend API"]
        DB[("PostgreSQL<br/>row-level tenant isolation")]
    end
    T1 --> API
    T2 --> API
    API --> DB
```

Planned approach: shared database, shared schema, **row-level tenancy** via a `workspaceId` column on every table + Prisma middleware enforcing tenant scoping on every query — avoiding the operational overhead of schema-per-tenant while keeping strict data isolation.

---

## 🗺️ Project Roadmap

- [x] **Phase 1** — Core platform: Docker, Postgres, Prisma, REST API
- [x] **Phase 2** — AI qualification pipeline (Groq/Llama 3.3), email drafting, n8n + Slack
- [x] **Phase 3** — Revenue console: landing page, dashboard, pipeline board, lead detail views
- [ ] **Phase 4** — Auth, multi-tenancy, RBAC, integrations marketplace, billing
- [ ] Public API + webhook system for third-party developers
- [ ] Self-serve n8n workflow templates library
- [ ] Lead enrichment (Clearbit/Apollo-style firmographic data)
- [ ] Configurable AI scoring rubrics per workspace
- [ ] Mobile-responsive PWA dashboard
- [ ] Audit-log export & SOC 2 readiness track

---

## 🔮 Future Enhancements

- **Model flexibility** — pluggable LLM provider layer (Groq / OpenAI / Anthropic / local models via Ollama)
- **Real-time updates** — WebSocket/SSE push for live pipeline changes across teammates
- **Analytics dashboard** — conversion funnels, source attribution, AI-score accuracy tracking
- **Voice-to-lead** — transcribe inbound calls into qualified leads automatically
- **Slack bot** — two-way Slack interface to update lead status without leaving the channel

---

## 🤝 Contributing

Contributions are welcome and genuinely appreciated — this project grows through community input.

1. **Fork** the repo and create your branch: `git checkout -b feat/my-feature`
2. **Install** dependencies in both `backend/` and `frontend/`
3. **Follow the architecture** — routes stay thin, business logic lives in `services/`
4. **Write clear commits** — Conventional Commits preferred (`feat:`, `fix:`, `docs:`, `refactor:`)
5. **Test locally** with Docker Compose before opening a PR
6. **Open a PR** with a clear description of the *why*, not just the *what*

Please open an issue first for large changes to discuss direction before investing significant time. See [`CONTRIBUTING.md`](./CONTRIBUTING.md) for full guidelines.

---

## 📄 License

Distributed under the **MIT License**. See [`LICENSE`](./LICENSE) for details.

---

## 🙏 Acknowledgements

- [Groq](https://groq.com) — blazing-fast LLM inference powering the qualification engine
- [Prisma](https://www.prisma.io) — type-safe database access
- [n8n](https://n8n.io) — open-source workflow automation
- [Tailwind CSS](https://tailwindcss.com) & [Lucide](https://lucide.dev) — UI foundation
- The open-source community this project stands on

---

<div align="center">

**Built for teams who want their pipeline to work while they sleep.**

⭐ Star this repo if LeadPilot is useful to you — it helps others find it.

</div>
