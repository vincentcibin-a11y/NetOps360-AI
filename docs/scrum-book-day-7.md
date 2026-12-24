# NetOps360 AI - Daily Development Record

**Day:** 7
**Date:** 24 December 2026
**Module:** Device Monitoring History
**Version:** 0.6

## Objective

Record and display historical network reachability results for registered devices.

## Feature Summary

- **Feature:** Device Monitoring History
- **Backend API developed:** `GET /api/monitoring/:deviceId`
- **Frontend history interface:** Added a monitoring history panel and a **View History** action in the device list.
- **Data displayed:** Status, response time and checked date/time.

## Work Completed

1. Added the monitoring history REST API route.
2. Connected the monitor endpoint to `MonitoringLog` persistence.
3. Added a React `MonitoringHistory` component.
4. Added loading, empty, error and successful-history states.
5. Added a **View History** action to every device row.

## Test Cases and Results

| Test case | Expected result | Result |
|---|---|---|
| Open monitoring history for a device with records | Show status, response time and checked date/time | Frontend implemented; browser capture pending |
| Open monitoring history for a device without records | Show a useful no-history message | Frontend implemented |
| Provide an invalid device ID | Return HTTP 400 with `Invalid device ID` | Passed |
| Request history for a device that does not exist | Return HTTP 404 with `Device not found` | Passed |
| Provide a history limit of 101 | Return HTTP 400 and explain the supported range | Passed |
| Request one of two history records | Return only the newest record | Passed |
| Backend cannot retrieve history | Return HTTP 500 | Implemented |
| Monitoring history is loading | Display a loading state | Implemented |

The automated monitoring-history suite is in `backend/tests/monitoringRoutes.test.js` and uses MongoMemoryServer with Supertest. It ran successfully with Node's built-in test runner:

- **Tests:** 6
- **Passed:** 6
- **Failed:** 0
- **Duration:** Initial MongoDB binary setup 406.78 seconds; subsequent runs use the cached binary

Additional API availability and unknown-route tests were added, bringing the suite to six cases.

## Backend API Validation

The monitoring-history endpoint was validated at `GET /api/monitoring/:deviceId`.

| Validation | Implemented result |
|---|---|
| Device identifier format | Invalid ObjectIds return HTTP 400 |
| Registered device lookup | Missing devices return HTTP 404 |
| History limit | Limits must be integers from 1 through 100 |
| Default limit | Requests without `limit` return up to 50 records |
| Ordering | Records are sorted newest first |
| Cache behaviour | Responses use `Cache-Control: no-store` |
| Failure handling | Unexpected database/API failures return HTTP 500 |

## Frontend Build and Lint Results

Verified in the `frontend` directory on 24 December 2026:

| Check | Command | Result |
|---|---|---|
| ESLint | `npm run lint` | Passed with no findings |
| Production build | `npm run build` | Passed; Vite transformed 80 modules |
| Output | `dist/index.html`, CSS and JavaScript bundles | Generated successfully |

## CI Validation

GitHub Actions now runs the backend test suite in a dedicated Node.js 22 job before frontend and Python validation.

| CI job | Command |
|---|---|
| Backend API tests | `npm ci && npm test` |
| Frontend lint and build | `npm ci && npm run lint && npm run build` |
| Python monitoring tests | `python -m unittest -v` |

## Bugs Identified and Fixes

| Bug or defect | Fix |
|---|---|
| The frontend service had no configurable history limit and always called the endpoint without query parameters | Added a `limit` parameter with a default of 50 and passed it through Axios params |
| Monitoring-history API cases could accidentally share the same test IP/device name | Added distinct test devices and IP addresses for limit and ordering scenarios |
| Backend test dependencies were not present in the lockfile or test script | Added `mongodb-memory-server` and `supertest`, with `npm test` using `node --test` |
| Repeated test setup could leave database connections open | Added `mongoose.disconnect()` and `mongo.stop()` cleanup in the test teardown |
| Duplicated/incomplete CSS rules could create inconsistent responsive layout | Consolidated the application stylesheet and added summary cards, responsive breakpoints and consistent states |

## Screenshots

Record the following successful browser and test screenshots before final demonstration:

- [ ] Backend test terminal showing 4 passing monitoring-history tests
- [ ] Frontend ESLint terminal showing successful completion
- [ ] Frontend Vite build terminal showing a successful production bundle
- [ ] Device dashboard with operational summary cards
- [ ] Device list with the **View History** action
- [ ] Monitoring history table with records
- [ ] No-history state
- [ ] Loading state
- [ ] Error state

Screenshot files should be added under `docs/screenshots/` using descriptive names such as `backend-tests.png`, `frontend-lint.png`, `frontend-build.png` and `monitoring-history.png`.

## GitHub Commit References

| Commit | Purpose |
|---|---|
| `4bacdef90b3674bcd87d0c73bd9cf38710581b84` | Add a configurable limit to the frontend monitoring-history request |
| `d7d4bcf54bc77fef1269701feadd9376c5bf6e6a` | Add monitoring-history API validation and ordering tests |
| `44c7dcf2214639dac78b042e0ebdd84753088d93` | Add backend test scripts and isolated test dependencies |
| `ee94f7258f567522a409fb20cbee5e4cc790611d` | Update the backend npm lockfile for reproducible test installation |

Repository: https://github.com/vincentcibin-a11y/NetOps360-AI

## Known Issues

- End-to-end results require MongoDB, the backend API and a functioning Python/ping environment.
- The initial MongoDB-memory-server run downloads a MongoDB binary; first-time test execution can be slower than subsequent runs.
- Browser screenshots are pending because the final application demonstration has not yet been captured.

## Next Activity

Complete local execution tests and add the approved screenshots to this record.
