# Contributing to LeadPilot

Thanks for considering a contribution — this project grows through community input.

## Getting Started

1. Fork the repo and clone your fork
2. Create a branch: `git checkout -b feat/my-feature`
3. Install dependencies in both `backend/` and `frontend/` (`npm install`)
4. Copy `.env.example` to `.env` and fill in a [Groq API key](https://console.groq.com)
5. Bring the stack up with `docker compose up --build`, or run backend/frontend separately — see the [README](./README.md#-local-development)

## Project Structure & Conventions

- **Backend follows a layered architecture**: `routes/` stay thin (validation only), business logic lives in `services/`, `controllers/` just wire requests to services. Don't put logic in routes or controllers.
- **TypeScript everywhere**, strict mode on. No `any` unless truly unavoidable — prefer proper types in `types/`.
- **Database changes** go through `backend/prisma/schema.prisma`, then `npm run db:push` in dev. Include the schema diff in your PR description.
- **Frontend** uses functional components + hooks. Shared logic goes in `hooks/`, API calls in `api/`, not inline in components.

## Commit Messages

Use [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add lead export to CSV
fix: correct lead score clamping in aiService
docs: update API reference for pagination
refactor: extract email formatting into helper
```

## Pull Requests

- Keep PRs focused — one feature or fix per PR
- Describe the *why*, not just the *what*
- For UI changes, include a screenshot or GIF
- For anything non-trivial, open an issue first to discuss direction before investing significant time
- Make sure `npm run build` (backend) and `npm run lint` (frontend, `tsc --noEmit`) pass before opening

## Reporting Bugs

Open an issue with:
- Steps to reproduce
- Expected vs. actual behavior
- Relevant logs (`docker compose logs backend`, browser console, etc.)

## Code of Conduct

Be respectful, be constructive, assume good faith. Harassment or discrimination of any kind won't be tolerated.
