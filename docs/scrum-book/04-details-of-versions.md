# Scrum Book - Part 4: Details of Versions

**Project:** NetOps360 AI

## Version history

| Version | Date | Increment | Reference |
|---|---|---|---|
| 0.1 | Initial setup | Repository structure and application foundation | Git history |
| 0.2–0.5 | Development | Device inventory, dashboard, search/filter and monitoring foundation | Git history |
| 0.6 | 24 Dec 2026 | Monitoring history, backend validation tests, CI and documentation | Commit history and Day 7 record |
| 0.7 | 24 Dec 2026 | Incident lifecycle and evidence-based rule diagnostic guidance; backend/frontend local checks and CI passed; local Python command blocked by missing interpreter | PR #3 |

## Version 0.6 baseline

- Device inventory CRUD.
- Dashboard counts and filters.
- One-target ICMP monitoring for registered devices.
- Persisted per-device monitoring history.
- Backend API tests: author-reported 6 passed, 0 failed.
- GitHub Actions run #10 passed backend, frontend and Python jobs.

## Version 0.7 feature branch

- Incident schema and lifecycle.
- Incident create/list/status APIs.
- Rule-based diagnostic guidance derived from the latest stored monitoring observation.
- Incident dashboard component.
- Incident API tests.
- GitHub Actions run #21 passed backend tests/production audit, frontend lint/build and Python monitoring tests for the current PR head.
- Author-reported local backend tests: 12 passed, 0 failed; `npm audit --omit=dev`: 0 vulnerabilities; frontend lint and production build passed.
- Local Python test command was blocked because `python` was not found on Windows; rerun after Python installation/PATH setup.
- Local end-to-end browser verification with MongoDB remains pending.

## Commit and review references

- Repository: https://github.com/vincentcibin-a11y/NetOps360-AI
- First review preparation: `docs/sprint-1-first-review.md`
- Demo script: `docs/first-review-demo-script.md`
- Incident feature pull request: https://github.com/vincentcibin-a11y/NetOps360-AI/pull/3
- Previous baseline CI: https://github.com/vincentcibin-a11y/NetOps360-AI/actions/runs/51558794370
- Current PR-head CI: https://github.com/vincentcibin-a11y/NetOps360-AI/actions/runs/51575212164

## Change log template

For each new increment record:
- Version number and date.
- Requirement/backlog IDs addressed.
- Files/modules changed.
- Database/API/UI changes.
- Tests run and actual results.
- Known limitations and defects.
- Commit SHA and pull request.
- Reviewer feedback and action items.

## First review sign-off

Complete only after the actual review:
- Review date:
- Guide feedback:
- Accepted version:
- Defects/action items:
- Approval/evaluation:
- Next sprint goal:
