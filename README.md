# NetOps360 AI

**An Agentic AI-Powered Intelligent Campus Network Operations and Management System**

NetOps360 AI is an academic MCA main-project prototype for centralised campus network device inventory, monitoring, incident investigation and operational reporting. The initial implementation is designed for a **simulated and authorised lab network**.

> **Project status:** Active development · Prototype  
> **Primary users:** Campus / university network administrators  
> **Current focus:** Device inventory, basic reachability checks and API integration

## Contents

- [Overview](#overview)
- [Problem statement](#problem-statement)
- [Objectives](#objectives)
- [Planned capabilities](#planned-capabilities)
- [Agent architecture](#agent-architecture)
- [Technology stack](#technology-stack)
- [Repository structure](#repository-structure)
- [Getting started](#getting-started)
- [API overview](#api-overview)
- [Development roadmap](#development-roadmap)
- [Safety and responsible use](#safety-and-responsible-use)
- [Academic project note](#academic-project-note)

## Overview

Campus networks contain routers, switches, servers, access points and security appliances. Keeping track of device information, availability and incidents across a network can become difficult when tasks are distributed across tools and manual processes.

NetOps360 AI aims to provide one web-based workspace for network inventory and operational visibility, with AI-assisted investigation and reporting planned as later development stages.

## Problem statement

Manual network operations can make it difficult to maintain a consistent view of devices, recognise recurring problems and prepare incident summaries. Administrators need a structured way to manage device information, review monitoring evidence and obtain explainable troubleshooting assistance.

## Objectives

1. Build a centralised inventory of network devices and their IP information.
2. Provide a dashboard for viewing network assets and their current recorded status.
3. Collect monitoring observations from an authorised simulated environment.
4. Support structured incident recording and evidence-based diagnosis.
5. Explore coordinated AI agents for analysis and report generation.
6. Maintain human oversight, auditability and safe operating boundaries.

## Planned capabilities

| Area | Planned capability |
|---|---|
| Device inventory | Add, view, update and remove device records |
| Dashboard | Summaries and device inventory overview |
| Monitoring | Availability and latency observations from lab devices |
| Incident management | Record, classify and track network incidents |
| AI-assisted diagnosis | Summarise evidence and suggest investigation steps |
| Reporting | Generate incident summaries and operational reports |
| Audit | Record important user and system actions |

Features are planned, not all currently implemented. Refer to the roadmap and repository code for the actual implementation status.

## Agent architecture

The planned design uses a central orchestrator to coordinate specialised agents:

1. **Network Monitoring Agent** — gathers permitted device status and monitoring observations.
2. **Network Diagnostic Agent** — runs approved, read-only diagnostic checks and organises evidence.
3. **Incident Analysis Agent** — interprets collected evidence and drafts possible explanations.
4. **Report Generation Agent** — prepares incident summaries and recommendations.

The orchestrator manages task flow and context. AI-generated findings are advisory and must be reviewed by an administrator. Automated configuration changes are outside the initial prototype scope.

## Technology stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite, JavaScript, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Monitoring / diagnostics | Python, ICMP and SNMP in an authorised lab |
| Agent orchestration | LangGraph (planned) |
| Network simulation | Cisco Packet Tracer and/or GNS3 |
| Version control | Git and GitHub |

The final stack may be refined as implementation and hardware constraints are validated.

## Repository structure

```text
NetOps360-AI/
├── frontend/       # React user interface
├── backend/        # Express API and MongoDB models
├── monitoring/     # Python ICMP reachability check
├── ai-agents/      # Planned agent workflows
├── docs/           # Scrum Book and project documentation
└── README.md
```

Some planned directories may be added as their modules are implemented.

## Getting started

### Prerequisites

- Node.js and npm
- MongoDB Community Server running locally, or an authorised MongoDB instance
- Git
- A code editor such as Visual Studio Code

### 1. Clone the repository

```bash
git clone https://github.com/vincentcibin-a11y/NetOps360-AI.git
cd NetOps360-AI
```

### 2. Configure the backend

```bash
cd backend
npm install
```

Copy the backend example file to a local `.env` file in the `backend` directory:

```bash
# Windows PowerShell
Copy-Item .env.example .env

# macOS / Linux
cp .env.example .env
```

Open `backend/.env` and confirm the values for your local MongoDB installation. The variable name used by the backend is `MONGODB_URI`.

Start the backend in development mode:

```bash
npm run dev
```

The API is expected at `http://localhost:5000` when startup and database connection succeed.

### 3. Configure the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite in your terminal.

### Configuration note

Keep real credentials, tokens and private connection strings in local environment files. Never commit `.env` files. The exact commands and configuration may change as the project evolves; check each folder's package scripts and environment example before running.

## API overview

All endpoints use the base URL `http://localhost:5000/api` during local development.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/devices` | List registered devices |
| POST | `/devices` | Register a device |
| GET | `/devices/:id` | Retrieve one device |
| PUT | `/devices/:id` | Update device name, type, IPv4 address or location |
| DELETE | `/devices/:id` | Delete a device |
| POST | `/devices/:id/monitor` | Run one bounded ICMP check against a registered device |

### Register a test device

```json
{
  "deviceName": "Local Test Host",
  "deviceType": "Server",
  "ipAddress": "127.0.0.1",
  "location": "Development Machine"
}
```

The normal create/update endpoints do not accept a status value. Status is maintained by monitoring results and begins as `Unknown`.

The monitor endpoint uses the device ID, retrieves its IP address from MongoDB, and invokes the fixed Python monitoring script with an argument list (not through a shell). Its response contains `ipAddress`, `status` (`Online`, `Offline` or `Unknown`) and `responseTime` when available. An ICMP timeout means no ping reply was received; it does not prove that the device is powered off.

Verify database connectivity and test all routes locally before a demonstration. Use only loopback, simulated devices or systems for which you have explicit permission.

## Development roadmap

- [x] Repository and initial application folders
- [x] Initial Scrum Book and Sprint 1 backlog
- [ ] Verify MongoDB device persistence locally
- [ ] Complete repeatable device management API tests
- [x] Build and integrate the React device dashboard
- [x] Add device editing, search and filtering
- [x] Add a single-target ICMP reachability check for registered devices (local verification pending)
- [ ] Add monitoring history and scheduled checks
- [ ] Add incident management and audit trail
- [ ] Prototype AI agent orchestration and explainable reports
- [ ] Run functional, integration and safety tests
- [ ] Prepare final documentation and demonstration

Checklist items must be updated only when the corresponding work is completed and tested.

## Safety and responsible use

- Use only simulated devices, lab networks or systems for which explicit permission has been granted.
- Begin with read-only monitoring and diagnostic operations.
- Do not scan, probe or test third-party or institutional networks without authorisation.
- Do not expose credentials, private IP inventories or sensitive logs in public commits.
- Treat AI outputs as suggestions, not verified facts.
- Require explicit administrator review before any future action that could affect network configuration or availability.
- Keep meaningful logs of diagnostic activity and administrative changes.

## Academic project note

This repository supports an MCA academic main project. The implementation, testing, design decisions and final report must reflect the student's own verified work and understanding. AI tools may be used as development assistance, but generated code and explanations must be reviewed, tested and properly acknowledged in accordance with institutional guidelines.

---

**Repository:** https://github.com/vincentcibin-a11y/NetOps360-AI  
**Branch:** `main`
