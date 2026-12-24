# Scrum Book - Part 1: Product Backlog

**Project:** NetOps360 AI  
**Review target:** First Scrum Review, 4 January 2027  
**Product Owner:** Internal Guide (as per project guidelines)  
**Scrum Master:** To be designated by the project team/guide

## Product goal

Provide a centralised, safe and understandable workspace for campus network administrators to maintain device inventory, inspect availability, record incidents and review evidence-based diagnostic guidance in a simulated or explicitly authorised network.

## Prioritised product backlog

| ID | User story | Priority | Acceptance criteria | Status at 24 Dec 2026 |
|---|---|---|---|---|
| PB-01 | As an administrator, I can register a network device | Must | Valid name, type, IPv4 and location are stored; invalid input is rejected | Implemented; verify locally |
| PB-02 | I can view, edit and delete registered devices | Must | CRUD operations work through UI and API | Implemented; verify locally |
| PB-03 | I can filter and search devices | Should | Search by name/IP/location and filter by type/status | Implemented; verify locally |
| PB-04 | I can check one registered lab device | Must | One bounded ICMP check returns Online/Offline/Unknown | Implemented; verify locally |
| PB-05 | I can inspect recent monitoring history | Must | Records are persisted and returned newest first with a bounded limit | Implemented; 6 backend tests reported passing |
| PB-06 | I can record and track an incident | Must | Incident links to a device and evidence; supports Open, Investigating and Resolved | Implemented in feature branch; CI/local validation pending |
| PB-07 | I can view diagnostic guidance | Should | Guidance cites stored evidence and is labelled rule-based | Implemented in feature branch; CI/local validation pending |
| PB-08 | I can prepare an operational report | Could | Export a concise report from verified inventory, monitoring and incident data | Pending; implement only after core features are stable |
| PB-09 | I can review an audit trail | Could | Administrative changes are recorded with timestamps | Pending |
| PB-10 | I can see multi-agent orchestration | Future | Separate agents operate through a controlled orchestrator and human approval | Future work; not part of first review |

## First review scope

**Required:** application startup, MongoDB connection, device CRUD, single-target monitoring, monitoring history, incident lifecycle, evidence-based diagnostic explanation, tests and a live demonstration.

**Stretch only if stable:** report export.

**Excluded:** autonomous network configuration, network-wide discovery, production network scanning, and claims of a fully autonomous multi-agent system.

## Definition of Done

A backlog item is complete only when its implementation exists, input/error cases are handled, relevant tests pass, the feature has been manually demonstrated where applicable, documentation is updated, and the student can explain the code and design decisions.

## Sprint 1 task breakdown

| Work item | Planned date | Evidence |
|---|---|---|
| Dependency and repository validation | 25 Dec | clean install, audit review and tests |
| Device CRUD validation | 26 Dec | UI/API test evidence |
| Monitoring and history validation | 27 Dec | lab check and history screenshot |
| Incident API and UI validation | 28–29 Dec | incident creation/status demo |
| Diagnostic rules and explanation | 30 Dec | evidence-linked output demo |
| Integration and error handling | 31 Dec–1 Jan | end-to-end scenario |
| Scrum Book, test evidence and slides | 2–3 Jan | complete review package |
| First Scrum Review | 4 Jan | live working demonstration |
