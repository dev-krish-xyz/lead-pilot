# LeadPilot — AI Lead Qualification & Client Onboarding Platform

An end-to-end AI automation platform that captures leads, qualifies them with OpenAI, triggers n8n workflows, sends Slack alerts, and drafts personalized follow-up emails — all in one system.

---

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     Browser / Client                     │
│                  React + Vite + Tailwind                 │
└───────────────────────────┬─────────────────────────────┘
                            │ REST API
┌───────────────────────────▼─────────────────────────────┐
│              Backend API  (Node + Express + TS)          │
│   ┌──────────────────────────────────────────────────┐  │
│   │  Routes → Controllers → Services → Prisma ORM   │  │
│   └──────────────────────┬───────────────────────────┘  │
└──────────────────────────┼──────────────────────────────┘
                           │
          ┌────────────────┼────────────────┐
          │                │                │
   ┌──────▼──────┐  ┌──────▼──────┐  ┌─────▼──────┐
   │ PostgreSQL  │  │     n8n     │  │  OpenAI    │
   │  (Prisma)   │  │  Webhooks   │  │  GPT-4o    │
   └─────────────┘  └──────┬──────┘  └────────────┘
                           │
                    ┌──────▼──────┐
                    │    Slack    │
                    │  Webhook    │
                    └─────────────┘
```

---

## Build Phases

| Phase | Description | Status |
|-------|-------------|--------|
| 1 | Foundation: Docker, PostgreSQL, Prisma schema, REST CRUD API | ✅ Done |
| 2 | AI: OpenAI qualification, n8n webhook, Slack alerts, email drafts | 🔲 Next |
| 3 | Frontend: Dashboard, pipeline, lead details, search & filter | 🔲 Pending |

---

## Quick Start (Docker)

### Prerequisites
- Docker + Docker Compose
- (Phase 2) OpenAI API key
- (Phase 2) Slack Incoming Webhook URL

### 1. Clone & configure

```bash
cp .env.example .env
# Edit .env with your API keys
```

### 2. Start all services

```bash
docker-compose up --build
```

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:4000 |
| n8n | http://localhost:5678 |
| PostgreSQL | localhost:5432 |

---

## Local Development (without Docker)

### Backend

```bash
cd backend
npm install
cp ../.env.example .env     # set DATABASE_URL to your local postgres
npm run db:push             # sync schema to DB
npm run dev                 # starts on :4000
```

### Frontend

```bash
cd frontend
npm install
npm run dev                 # starts on :3000
```

---

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | ✅ |
| `PORT` | Backend port (default: 4000) | |
| `FRONTEND_URL` | CORS allowed origin | |
| `OPENAI_API_KEY` | OpenAI API key (Phase 2) | Phase 2 |
| `N8N_WEBHOOK_URL` | n8n webhook endpoint (Phase 2) | Phase 2 |
| `SLACK_WEBHOOK_URL` | Slack incoming webhook (Phase 2) | Phase 2 |
| `VITE_API_URL` | Frontend → backend URL | |

---

## API Reference

### Leads

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/leads/stats` | Dashboard statistics |
| `GET` | `/api/leads` | List leads (paginated) |
| `POST` | `/api/leads` | Create new lead |
| `GET` | `/api/leads/:id` | Get lead with activities |
| `PATCH` | `/api/leads/:id/status` | Update pipeline status |
| `DELETE` | `/api/leads/:id` | Delete lead |

### Query Parameters for `GET /api/leads`

| Param | Type | Description |
|-------|------|-------------|
| `page` | number | Page number (default: 1) |
| `limit` | number | Results per page (default: 10) |
| `status` | string | Filter by status |
| `search` | string | Search name/email/company |
| `minScore` | number | Minimum lead score |
| `maxScore` | number | Maximum lead score |

### Lead Pipeline Statuses

```
NEW → QUALIFIED → CONTACTED → PROPOSAL_SENT → WON
                                             ↘ LOST
```

---

## Project Structure

```
leadpilot/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma        # Database schema
│   ├── src/
│   │   ├── controllers/         # Route handlers
│   │   ├── lib/
│   │   │   └── prisma.ts        # DB client singleton
│   │   ├── middleware/
│   │   │   └── errorHandler.ts  # Global error handler
│   │   ├── routes/
│   │   │   └── leads.ts         # Lead routes + validation
│   │   ├── services/
│   │   │   ├── activityService.ts  # Timeline logging
│   │   │   └── leadService.ts      # Business logic
│   │   ├── types/
│   │   │   └── index.ts         # Shared TypeScript types
│   │   └── index.ts             # Express app entry point
│   ├── Dockerfile
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── leads.ts         # API client
│   │   ├── types/
│   │   │   └── index.ts         # Shared types + constants
│   │   ├── App.tsx              # Phase 1: status page
│   │   ├── index.css            # Tailwind base
│   │   └── main.tsx             # React entry point
│   ├── Dockerfile
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.ts
├── docker-compose.yml
├── .env.example
└── README.md
```

---

## Data Models

### Lead

```typescript
{
  id: string              // CUID
  name: string
  email: string           // unique
  company: string
  website?: string
  budget: string
  country: string
  serviceInterest: string
  message: string
  status: LeadStatus      // NEW | QUALIFIED | CONTACTED | PROPOSAL_SENT | WON | LOST

  // AI fields (Phase 2)
  leadScore?: number      // 0-100
  industry?: string
  companySize?: string
  budgetCategory?: string
  urgency?: string
  painPoints: string[]
  recommendedService?: string
  aiSummary?: string
  emailDraft?: string

  createdAt: DateTime
  updatedAt: DateTime
  activities: Activity[]
}
```

### Activity

```typescript
{
  id: string
  leadId: string
  type: ActivityType   // LEAD_CREATED | AI_QUALIFIED | STATUS_UPDATED | EMAIL_DRAFTED | SLACK_NOTIFIED
  message: string
  metadata?: JSON
  createdAt: DateTime
}
```
