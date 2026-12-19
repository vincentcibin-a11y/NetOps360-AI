# NetOps360 AI — Architecture Notes

## 1. Architecture style

The prototype follows a modular web-application design. React communicates with a Node.js/Express API. The API persists inventory and incident data in MongoDB. Separate monitoring and AI-agent modules are planned so that privileged network operations do not run inside ordinary web request handlers.

## 2. Logical components

| Component | Responsibility | Initial boundary |
|---|---|---|
| React frontend | Dashboard, forms, inventory and incident views | Calls the backend API |
| Express backend | Validation, business rules and REST endpoints | Does not expose database credentials |
| MongoDB | Device, incident, monitoring and audit records | Local development database |
| Monitoring service | Collects status and latency observations | Simulated / explicitly authorised devices |
| Agent orchestrator | Coordinates specialised AI workflows | Advisory workflows only |
| Human administrator | Reviews incidents and proposed actions | Approval authority |

## 3. Planned agent flow

1. Monitoring Agent receives an approved monitoring request and produces timestamped observations.
2. Diagnostic Agent organises read-only diagnostic evidence.
3. Incident Analysis Agent receives evidence and produces a reasoned, uncertainty-aware summary.
4. Report Generation Agent prepares a concise report with supporting observations.
5. The orchestrator records the workflow result for administrator review.

Agents should not invent telemetry. Each finding should distinguish observed facts, model interpretation and unverified hypotheses.

## 4. Data domains

- Devices: name, type, IP address, location, recorded status and timestamps.
- Monitoring logs: device reference, check type, measured value, result and timestamp.
- Incidents: title, description, severity, status, affected devices and timeline.
- AI reports: incident reference, evidence summary, suggested checks, model metadata and review status.
- Audit logs: actor, action, target, timestamp and outcome.

Schema details should be documented alongside the corresponding Mongoose models before implementation is considered complete.

## 5. Security and safety controls

- Restrict monitoring to explicitly approved lab targets.
- Use allowlists for simulated device addresses.
- Validate and normalise all API input.
- Keep secrets in environment variables and exclude them from version control.
- Apply authentication and role-based authorisation before multi-user deployment.
- Keep monitoring and diagnostic tools read-only in the initial release.
- Require human approval for any future state-changing operation.
- Record relevant administrative and diagnostic activity.

## 6. Deployment assumptions

Development is local-first. Do not expose the development API or MongoDB instance to the public internet. Production deployment, authentication, TLS, backup and operational hardening require separate design and testing.
