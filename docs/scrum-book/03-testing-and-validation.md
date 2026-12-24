# Scrum Book - Part 3: Testing and Validation

**Project:** NetOps360 AI  
**Review target:** 4 January 2027

## Testing strategy

| Test level | Scope | Evidence required |
|---|---|---|
| Unit | Python ICMP result handling and diagnostic rules | Test runner output |
| API integration | Device, monitoring-history and incident routes | Node test runner output |
| Frontend quality | ESLint and Vite production build | Command output |
| CI | Backend, frontend and Python jobs | GitHub Actions run |
| Manual integration | Browser + API + MongoDB + Python monitor | Genuine screenshots and demo checklist |

## Existing backend monitoring-history cases

| Test | Expected result | Recorded status |
|---|---|---|
| Invalid device ID | HTTP 400 | Passed in reported six-test suite |
| API root | HTTP 200 and service message | Passed in reported six-test suite |
| Unknown route | HTTP 404 JSON | Passed in reported six-test suite |
| Missing device | HTTP 404 | Passed in reported six-test suite |
| Limit greater than 100 | HTTP 400 | Passed in reported six-test suite |
| History ordering and limit | Newest record first; requested count respected | Passed in reported six-test suite |

Author-reported local result on 24 December 2026: 6 passed, 0 failed.

## Incident API tests added in feature branch

| Test | Expected result | Status |
|---|---|---|
| Create without valid device ID | HTTP 400 | Passed in GitHub Actions run #19; local manual verification pending |
| Create incident | HTTP 201; device, evidence and diagnosis stored | Pending CI/local execution |
| List and filter incidents | HTTP 200; populated device and correct filter | Pending CI/local execution |
| Unsupported filter | HTTP 400 | Pending CI/local execution |
| Update status | HTTP 200; new lifecycle status returned | Pending CI/local execution |
| Unsupported lifecycle status | HTTP 400 | Pending CI/local execution |

## Python monitoring tests

- Reject invalid IPv4 address.
- Return Online when the mocked ping succeeds.
- Return Offline when the mocked ping fails.
- Return Unknown when the system ping utility is unavailable.

## CI baseline

GitHub Actions run #10 on 24 December 2026 passed all three jobs for the pre-incident implementation commit:
- Backend tests and production dependency audit.
- Frontend ESLint and production build.
- Python monitoring unit tests.

GitHub Actions run #19 passed all three jobs for the incident feature branch. Local manual verification with MongoDB and the browser is still required before the feature is accepted as fully demonstrated.

## Manual test checklist

- [ ] Start MongoDB.
- [ ] Start backend and confirm API root responds.
- [ ] Start frontend and load dashboard.
- [ ] Create a loopback/simulated device (for example 127.0.0.1).
- [ ] Edit device details and verify the change.
- [ ] Run one monitoring check.
- [ ] Open history and confirm the new record appears.
- [ ] Create an incident linked to the device.
- [ ] Confirm incident evidence and rule-based diagnostic explanation.
- [ ] Move incident through Investigating and Resolved.
- [ ] Reload the page and confirm data persists.
- [ ] Delete the test device only after preserving any screenshots/evidence.
- [ ] Capture genuine screenshots for the Scrum Book.

## Dependency audit

The author previously reported five findings in the full local npm audit, associated with development/test dependency paths. The production-only audit passed in CI run #10. Review and remediate development dependency advisories without blindly applying breaking upgrades. Record the final audit output and package versions.

## Defect log

Add every discovered defect with date, severity, reproduction steps, fix commit and retest result. Do not invent test results or mark pending cases as passed.
