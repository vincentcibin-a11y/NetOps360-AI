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

Author-reported local result on 24 December 2026: the complete backend suite (monitoring-history/device and incident tests) passed 12 tests, 0 failed.

## Incident API tests added in feature branch

| Test | Expected result | Status |
|---|---|---|
| Create without valid device ID | HTTP 400 | Passed locally on 24 Dec 2026 and in CI run #21 |
| Create incident | HTTP 201; device, evidence and diagnosis stored | Passed locally on 24 Dec 2026 and in CI run #21 |
| List and filter incidents | HTTP 200; populated device and correct filter | Passed locally on 24 Dec 2026 and in CI run #21 |
| Unsupported filter | HTTP 400 | Passed locally on 24 Dec 2026 and in CI run #21 |
| Update status | HTTP 200; new lifecycle status returned | Passed locally on 24 Dec 2026 and in CI run #21 |
| Unsupported lifecycle status | HTTP 400 | Passed locally on 24 Dec 2026 and in CI run #21 |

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

GitHub Actions run #21 for the current PR head passed all three jobs. Local checks on 24 Dec 2026: 12 backend tests passed, production dependency audit found zero vulnerabilities, frontend lint passed and production build passed. The Python unit-test command could not run locally because Windows did not recognise `python`; install/configure Python and rerun it. Browser/MongoDB end-to-end verification remains pending.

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

The author-reported local `npm ci` audit on 24 Dec 2026 reported five findings (2 moderate, 3 critical) in the full dependency tree. `npm audit --omit=dev` returned zero vulnerabilities. The frontend install audit returned zero vulnerabilities. Review development/test dependency advisories separately; do not use `npm audit fix --force` without reviewing breaking changes. `mongodb-memory-server` printed a pending install-script approval warning; review the package script before approving it. Mongoose printed a deprecation warning for `findOneAndUpdate({ new: true })`; consider `returnDocument: 'after'` in the affected code.

## Defect log

Add every discovered defect with date, severity, reproduction steps, fix commit and retest result. Do not invent test results or mark pending cases as passed.
