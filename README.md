# NetOps360 AI

**An Agentic AI-Powered Intelligent Campus Network Operations and Management System**

NetOps360 AI is an academic MCA main-project prototype for centralised campus network device inventory, monitoring, incident investigation and operational reporting. The current implementation is intended for a **simulated or explicitly authorised lab network**.

> **Status:** Active development · Academic prototype  
> **Primary users:** Campus and university network administrators  
> **Implemented foundation:** Device inventory, dashboard summaries, single-device ICMP reachability checks, monitoring history, incident lifecycle and deterministic evidence-based diagnostic guidance  
> **Planned work:** Audit trail, simulated topology integration, AI-assisted investigation and report generation

## Contents

- [Overview](#overview)
- [Current implementation](#current-implementation)
- [Architecture](#architecture)
- [Technology stack](#technology-stack)
- [Repository structure](#repository-structure)
- [Local setup](#local-setup)
- [Environment configuration](#environment-configuration)
- [API reference](#api-reference)
- [Monitoring behaviour](#monitoring-behaviour)
- [Quality checks](#quality-checks)
- [Roadmap](#roadmap)
- [Safety and responsible use](#safety-and-responsible-use)
- [Academic project note](#academic-project-note)

## Overview

Campus networks contain routers, switches, servers, access points and security appliances. As the number of devices grows, administrators need a consistent way to maintain inventory, review availability, investigate incidents and prepare operational reports.

NetOps360 AI aims to provide a central web workspace for these activities. The project is being developed incrementally: the current prototype focuses on device inventory and basic reachability evidence before introducing more advanced automation or AI orchestration.

## Current implementation

| Module | Current status |
|---|---|
| Device inventory | Implemented: create, list, update and delete |
| Dashboard | Implemented: inventory totals and status counts |
| Search and filters | Implemented: name, IP, location, device type and status |
| Reachability monitoring | Implemented: one bounded ICMP check for a registered target |
| Monitoring history | Implemented: recent records per device |
| Backend API tests | Implemented: device/monitoring and incident API regression coverage |
| Incident management | Implemented: create, list, severity and Open/Investigating/Resolved lifecycle |
| Audit trail | Planned |
| Evidence-based diagnostics | Implemented: deterministic rule-based guidance from latest monitoring evidence (not an LLM agent) |
| AI agent orchestration | Planned |
| AI-generated reports | Planned |

Implementation status should be changed only after the corresponding behaviour has been locally tested.

## Architecture

```text
React + Vite frontend
        |
        | HTTP / JSON
        v
Node.js + Express API
        |
        +------ MongoDB (device inventory and monitoring logs)
        |
        +------ Python ICMP monitor (one registered target per request)

Planned:
Orchestrator
  +-- Network Monitoring Agent
  +-- Network Diagnostic Agent
  +-- Incident Analysis Agent
  +-- Report Generation Agent
```

The planned agents are coordinated by a central orchestrator. AI output is advisory and must reference the evidence used. Any future operation that could change network state must require explicit administrator approval.

## Technology stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, JavaScript, Axios |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Monitoring | Python, ICMP |
| Agent orchestration | LangGraph (planned) |
| Network simulation | Cisco Packet Tracer and/or GNS3 |
| Version control and CI | Git, GitHub Actions |

## Repository structure

```text
NetOps360-AI/
├── .github/workflows/  # CI workflow
├── backend/
│   ├── config/         # MongoDB connection
│   ├── models/         # Device and monitoring log schemas
│   ├── routes/         # REST API routes
│   ├── tests/          # Backend API tests
│   └── server.js
├── frontend/
│   └── src/
│       ├── components/
│       ├── services/
│       ├── App.jsx
│       └── App.css
├── monitoring/         # Python ICMP check, unit tests and setup guide
│   └── README.md
└── docs/               # Architecture, security, Scrum Book and review evidence
```

## Local setup

### Prerequisites

- Node.js 22 (used by CI)
- Python 3
- MongoDB Community Server, running locally, or an authorised MongoDB instance
- Git
- Visual Studio Code or another code editor

### 1. Clone the repository

```bash
git clone https://github.com/vincentcibin-a11y/NetOps360-AI.git
cd NetOps360-AI
```

### 2. Configure and start the backend

```bash
cd backend
npm ci
```

Create a local environment file from the template:

**Windows PowerShell**
```powershell
Copy-Item .env.example .env
```

**macOS / Linux**
```bash
cp .env.example .env
```

Start MongoDB, then run:

```bash
npm run dev
```

The API listens on `http://localhost:5000` by default. A successful startup also requires a reachable MongoDB instance.

### 3. Start the frontend

Open a second terminal from the repository root:

```bash
cd frontend
npm ci
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Environment configuration

Backend `.env` variables:

| Variable | Purpose | Default |
|---|---|---|
| `PORT` | Express server port | `5000` |
| `MONGODB_URI` | MongoDB connection string | No implicit production default; set it in `.env` |
| `CORS_ORIGIN` | Comma-separated allowed browser origins | `http://localhost:5173` |

For a different local frontend origin, update `CORS_ORIGIN`. Do not use a wildcard in a deployed environment. Keep credentials and private connection strings in local `.env` files; commit only safe placeholders in `.env.example`.

Optional frontend variable:

| Variable | Purpose | Default |
|---|---|---|
| `VITE_API_URL` | Backend API base URL | `http://localhost:5000/api` |

## API reference

Local development base URL: `http://localhost:5000/api`.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/devices` | List devices |
| POST | `/devices` | Register a device |
| GET | `/devices/:id` | Retrieve one device |
| PUT | `/devices/:id` | Update editable device details |
| DELETE | `/devices/:id` | Delete a device |
| POST | `/devices/:id/monitor` | Run one bounded ICMP check for a registered device |
| GET | `/monitoring/:deviceId?limit=50` | Retrieve recent monitoring records (limit 1–100) |
| GET | `/incidents` | List up to 100 incidents; optional `status` filter |
| POST | `/incidents` | Create an incident linked to a registered device and latest monitoring evidence |
| PATCH | `/incidents/:id/status` | Update status to Open, Investigating or Resolved |

### Register a lab device

```json
{
  "deviceName": "Local Test Host",
  "deviceType": "Server",
  "ipAddress": "127.0.0.1",
  "location": "Development Machine"
}
```

Device status is read-only through normal create/update operations. It is updated from successful `Online` or `Offline` monitoring observations and otherwise remains unchanged.

### Retrieve monitoring history

```http
GET /api/monitoring/<deviceId>?limit=50
```

The endpoint validates the device identifier, verifies that the device exists, bounds the requested result count (1–100), and returns newest records first. Each record includes the device reference, IP address, status, response time, error (when present) and timestamp.

## Monitoring behaviour and limitations

The monitoring endpoint looks up the IP address from a device already stored in MongoDB and invokes the fixed Python script using an argument array rather than a shell command. The check has a bounded execution timeout.

A result of `Online` means an ICMP response was received. `Offline` means no response was received within the configured check. This does **not** prove that a device is powered off: ICMP may be filtered or deprioritised. `Unknown` indicates an inconclusive check.

The prototype does not perform network-wide discovery or configuration changes. Monitoring is a manual, single-target operation.

## Quality checks

Run these commands before pushing changes.

**Backend**
```bash
cd backend
npm ci
npm test
npm audit --omit=dev
```

**Frontend**
```bash
cd frontend
npm ci
npm run lint
npm run build
```

**Python monitoring**
```bash
cd monitoring
python -m unittest -v
```

On Windows, use `py -m unittest -v` if the Python launcher is installed. See [monitoring/README.md](monitoring/README.md) for Windows setup, manual checks and status interpretation.

GitHub Actions runs backend tests and a production-dependency audit, frontend lint/build, and Python unit tests for pushes to `main` and pull requests targeting `main`. A passing workflow is evidence for these checks only; it is not a substitute for manual end-to-end testing.

## Roadmap

- [x] Initial repository structure and documentation
- [x] Device inventory API and React interface
- [x] Device search and filters
- [x] Single-target ICMP monitor
- [x] Per-device monitoring history
- [x] Backend API regression tests
- [x] CI coverage for backend, frontend and Python monitoring tests
- [x] Incident lifecycle management
- [x] Evidence-based rule diagnostic guidance
- [ ] Audit trail for administrative and monitoring events
- [ ] Simulated network topology integration
- [ ] AI-assisted incident analysis with evidence references
- [ ] Human-reviewed operational report generation
- [ ] End-to-end browser verification and demonstration evidence

## Safety and responsible use

- Test only simulated devices, loopback addresses or systems for which explicit permission has been granted.
- Never run scans or probes against institutional or third-party networks without written authorisation.
- Begin with read-only diagnostics; avoid automated configuration changes.
- Do not publish credentials, sensitive IP inventories, private network diagrams or real incident logs.
- Treat AI output as a hypothesis, not verified operational truth.
- Require explicit administrator review before any future action that could affect network availability or configuration.

See [docs/SECURITY.md](docs/SECURITY.md) for the project testing boundary.

## Academic project note

This repository supports an MCA academic main project. Design decisions, implementation, testing, Scrum records and the final report must reflect work the student understands and has verified. AI-assisted code must be reviewed, tested, explained and acknowledged in line with institutional guidelines.

---

**Repository:** https://github.com/vincentcibin-a11y/NetOps360-AI  
**Default branch:** `main`
