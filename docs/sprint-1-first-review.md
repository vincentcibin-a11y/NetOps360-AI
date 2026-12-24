# Sprint 1 - First Scrum Review Preparation

**Project:** NetOps360 AI  
**Review date:** 4 January 2027  
**Review type:** First sprint release and Scrum review  
**Development environment:** Simulated or explicitly authorised lab network only

## Review objective

Demonstrate a stable, working vertical slice of the campus network operations prototype. Prioritise correct device inventory, one-target monitoring, history and evidence-backed incident investigation over unfinished multi-agent features.

## Proposed review increment

| Priority | Capability | Acceptance evidence |
|---|---|---|
| Must | Backend and frontend start reliably with MongoDB | Successful startup and dashboard screenshot |
| Must | Create, list, update and delete a lab device | Live CRUD demonstration |
| Must | Run a bounded ICMP check for one registered lab device | Show status and response time |
| Must | Persist and display monitoring history | Show a history record and empty state |
| Must | Validate API errors and history limits | Automated backend tests |
| Should | Record an incident linked to a device and monitoring evidence | Create, view and update an incident in the UI/API |
| Should | Basic diagnostic explanation based on supplied monitoring evidence | Show evidence, likely cause and clearly labelled recommendation |
| Could | Simple report/export for the demonstration | Only if core features are stable |
| Out of scope for this review | Autonomous network configuration, network-wide scanning, production deployment and fully autonomous multi-agent operations | Do not claim these are implemented |

The incident and diagnostic items are implemented in the review branch and covered by automated tests. The diagnostic is deterministic/rule-based, not an LLM or autonomous agent. Local browser/MongoDB demonstration is still required.

## Demonstration sequence

1. Explain the problem and the intended users.
2. Show the architecture: React frontend, Express API, MongoDB and Python ICMP monitor.
3. Register a simulated or loopback lab device.
4. Edit the device details and show the inventory/search.
5. Run one monitoring check and explain what Online/Offline means.
6. Open the monitoring history and show the recorded timestamp and response time.
7. If incident management is implemented, create an incident using the monitoring result as evidence.
8. If diagnostic assistance is implemented, show the evidence supplied to it and distinguish facts from hypotheses.
9. Show automated test and CI results.
10. Explain limitations, safety boundaries and next sprint priorities.

## Pre-review acceptance checklist

### Application

- [ ] Fresh clone can install dependencies using lockfiles.
- [ ] MongoDB connection succeeds using local environment configuration.
- [ ] Backend starts and health/API endpoint responds.
- [ ] Frontend starts and can communicate with the backend.
- [ ] Device CRUD works through the UI.
- [ ] Monitoring works against a permitted lab/loopback target.
- [ ] Monitoring history displays persisted records.
- [ ] Empty, loading and error states are understandable.
- [ ] No secrets or real institutional network data are committed.

### Quality

- [x] Backend tests pass locally (12 passed, 0 failed on 24 Dec 2026).
- [x] Backend production dependency audit passes locally (`npm audit --omit=dev`: 0 vulnerabilities).
- [x] Frontend lint passes locally (24 Dec 2026).
- [x] Frontend production build passes locally (24 Dec 2026).
- [ ] Python unit tests pass locally (blocked: Windows could not find `python`; install Python/add it to PATH and rerun).
- [x] GitHub Actions run #21 is green for the current PR head; rerun after any further code changes.
- [ ] Known dependency audit findings are documented and not hidden.
- [ ] A manual end-to-end demonstration has been completed.

### Scrum Book and presentation

- [ ] Product backlog reflects actual completed and pending work.
- [ ] Database design matches the implemented schemas.
- [ ] UI design screenshots are genuine application captures.
- [ ] Testing section includes test cases, expected results and actual results.
- [ ] Version details identify commits and sprint changes.
- [ ] Architecture diagram reflects implemented components and labels planned components.
- [ ] Limitations and future work are explained honestly.

## Current verified baseline (24 December 2026)

- Local backend test suite on 24 Dec 2026: 12 passed, 0 failed.
- Local backend production dependency audit: 0 vulnerabilities (`npm audit --omit=dev`). Full backend dependency audit reports five findings (2 moderate, 3 critical), currently in the development/test dependency tree; do not blindly force-upgrade.
- Local frontend ESLint and Vite production build passed on 24 Dec 2026; frontend install audit reported 0 vulnerabilities.
- Local Python test command is blocked because Windows did not recognise `python`; local Python verification remains open.
- GitHub Actions run #21 for current PR head `a0da8001f230473ba30b690fefb3c900d281c569` passed backend, frontend and Python jobs.
- Local MongoDB/browser end-to-end verification and genuine screenshots remain required.
- Incident feature is in draft PR #3 and must not be merged until reviewed.

CI run: https://github.com/vincentcibin-a11y/NetOps360-AI/actions/runs/51575212164  
Pull request: https://github.com/vincentcibin-a11y/NetOps360-AI/pull/3

## Review outcome record

Complete this section during/after the actual review. Do not pre-fill approval or marks.

- **Review date:** Pending
- **Guide/Review panel feedback:** Pending
- **Accepted increment:** Pending
- **Defects / action items:** Pending
- **Next sprint goal:** Pending
- **Approval / evaluation result:** Pending
