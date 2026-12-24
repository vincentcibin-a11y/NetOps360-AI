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

The incident and diagnostic items are proposed sprint work, not completed features. Update their status only after implementation and testing.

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

- [ ] Backend tests pass locally.
- [ ] Frontend lint passes locally.
- [ ] Frontend production build passes locally.
- [ ] Python unit tests pass locally.
- [ ] GitHub Actions is green for the final review commit.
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

- Backend baseline test suite: author-reported local result of 6 passed, 0 failed.
- GitHub Actions run #19 for incident feature commit `5f73e94172bdcdb86e7945c6aa056e6677d18f17`: backend tests/production audit, frontend ESLint/build and Python monitoring tests all passed.
- Incident feature has automated CI coverage; local end-to-end browser verification remains pending.
- Pull request #2 remains a draft and is not merged.
- The author-reported full local npm audit had five findings in development/test dependency paths; production-only audit passed in CI.
- Local end-to-end demo and browser screenshots are still required.

CI run: https://github.com/vincentcibin-a11y/NetOps360-AI/actions/runs/51573469185  
Pull request: https://github.com/vincentcibin-a11y/NetOps360-AI/pull/2

## Review outcome record

Complete this section during/after the actual review. Do not pre-fill approval or marks.

- **Review date:** Pending
- **Guide/Review panel feedback:** Pending
- **Accepted increment:** Pending
- **Defects / action items:** Pending
- **Next sprint goal:** Pending
- **Approval / evaluation result:** Pending
