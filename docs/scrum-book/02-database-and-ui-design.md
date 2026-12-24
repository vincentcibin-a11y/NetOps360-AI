# Scrum Book - Part 2: Database and UI Design

**Project:** NetOps360 AI  
**Version:** Design baseline for first Scrum Review

## System architecture

```text
React + Vite user interface
  |-- Device inventory and dashboard
  |-- Monitoring history
  |-- Incident management and diagnostic guidance
  |
  v
Node.js + Express REST API
  |-- Device routes
  |-- Monitoring history routes
  |-- Incident routes
  |-- Rule-based diagnostic service
  |
  +--> MongoDB / Mongoose
  |      |-- Device
  |      |-- MonitoringLog
  |      |-- Incident
  |
  +--> Python ICMP monitor
         |-- one registered target per request
         |-- bounded timeout; read-only
```

Future architecture may add a controlled orchestrator and separate monitoring, diagnostic, incident-analysis and report-generation agents. Those agents are planned, not claimed as implemented in this version.

## Database collections

### Device

| Field | Type | Purpose |
|---|---|---|
| _id | ObjectId | Primary identifier |
| deviceName | String | Required device name, 2–80 characters |
| deviceType | String | Router, Switch, Server, Access Point or Firewall |
| ipAddress | String | Unique, validated IPv4 address |
| location | String | Device location |
| status | String | Online, Offline or Unknown; updated by monitoring |
| createdAt / updatedAt | Date | Timestamps |

### MonitoringLog

| Field | Type | Purpose |
|---|---|---|
| _id | ObjectId | Primary identifier |
| device | ObjectId reference | Associated device |
| ipAddress | String | Address observed by the check |
| status | String | Online, Offline or Unknown |
| responseTime | Number/null | Measured round-trip duration where available |
| error | String/null | Diagnostic process error, if any |
| createdAt / updatedAt | Date | Timestamps |

### Incident

| Field | Type | Purpose |
|---|---|---|
| _id | ObjectId | Primary identifier |
| device | ObjectId reference | Associated device |
| title | String | Required incident title |
| description | String | Optional incident description |
| severity | String | Low, Medium, High or Critical |
| status | String | Open, Investigating or Resolved |
| evidence | Object | IP, observed status, response time and check time |
| diagnosis | Object | Summary, recommendation and basis |
| createdAt / updatedAt | Date | Timestamps |

## Relationships

- One Device can have many MonitoringLog records.
- One Device can have many Incident records.
- Each Incident stores a snapshot of the monitoring evidence and diagnostic guidance available when it was created.

## UI screens/components

1. **Dashboard:** total devices, online, offline and unknown counts.
2. **Device inventory:** search, type/status filters, add/edit/delete and monitor actions.
3. **Monitoring history:** recent status, response time and timestamp; loading, empty and error states.
4. **Incident management:** create an incident for a registered device, choose severity, review stored evidence and update lifecycle status.
5. **Diagnostic guidance:** deterministic explanation and recommended next checks; explicitly not a confirmed root cause or LLM-generated result.

## Design constraints

- Device status cannot be manually set through ordinary CRUD.
- Only registered devices are monitored.
- API inputs are validated and result limits are bounded.
- Monitoring is read-only and limited to simulated or explicitly authorised systems.
- Any future configuration-changing operation must require explicit human approval.
