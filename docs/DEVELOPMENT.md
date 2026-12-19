# Development Guide

## Branch and commit practice

- Use `main` for stable, reviewed work.
- Prefer short feature branches for larger changes (for example, `feature/device-dashboard`).
- Use descriptive commits such as `feat(devices): add device inventory form`.
- Do not commit generated dependencies, build output, local databases or secrets.
- Keep commits small enough to explain during project review.

## Local setup

### Backend

```bash
cd backend
npm install
```

Create `.env` locally using `.env.example` as a template. Confirm MongoDB is running before starting the API.

```bash
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Before committing

1. Run the backend and frontend locally.
2. Test the changed user flow manually.
3. Check browser and server console output.
4. Verify no secrets or personal data are staged.
5. Review the diff with `git diff --cached`.
6. Update the relevant Scrum Book entry.

## Suggested commit format

```text
type(scope): concise description
```

Common types: `feat`, `fix`, `docs`, `test`, `refactor`, `chore`.

## Reporting a bug

Include:
- What you expected.
- What happened instead.
- Steps to reproduce.
- Relevant error message (remove secrets and sensitive network details).
- Environment and versions.
