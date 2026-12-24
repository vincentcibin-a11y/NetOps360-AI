# First Scrum Review - Presentation Notes and Demonstration Script

**Presenter:** Cibin Vincent  
**Project:** NetOps360 AI  
**Target review:** 4 January 2027

## Suggested 5–7 minute presentation

### 1. Introduction (30 seconds)

Good morning. My project is NetOps360 AI, an intelligent campus network operations and management system. The goal is to provide a central workspace where a network administrator can manage registered devices, monitor availability, review monitoring history and track incidents.

### 2. Problem and motivation (45 seconds)

Campus networks contain routers, switches, servers and access points. Administrators need to maintain device information, check reachability and follow up on incidents. This prototype brings these activities into one interface and keeps monitoring observations linked to devices and incidents.

### 3. Architecture (60 seconds)

The frontend is developed using React and Vite. It communicates with a Node.js and Express REST API. MongoDB stores device, monitoring and incident records. A Python script performs a bounded ICMP reachability check for one registered device at a time.

The current diagnostic guidance is deterministic and rule-based. It uses the latest stored monitoring evidence. It is not yet a large language model or autonomous agent. Agent orchestration is planned as a later enhancement.

### 4. Live demonstration (2–3 minutes)

1. Show the dashboard and device summary.
2. Add a simulated or loopback device.
3. Edit the device details.
4. Run a single-target monitoring check.
5. Open monitoring history and explain the timestamp and response time.
6. Create an incident linked to the device.
7. Explain the evidence snapshot and diagnostic recommendation.
8. Change the incident status from Open to Investigating and then Resolved.
9. Refresh the page to demonstrate persistence.

### 5. Testing and safety (45 seconds)

Explain the backend tests, frontend lint/build, Python tests and CI results using the latest verified run. Demonstrate only against loopback or a simulated/explicitly authorised lab target. Explain that ICMP non-response does not prove a device is powered off. No network-wide scanning or automatic configuration changes are performed.

### 6. Conclusion (30 seconds)

The first increment establishes the device, monitoring, history and incident-management foundation. Future work includes audit logging, simulated topology integration, stronger diagnostic intelligence, controlled agent orchestration and report generation.

## Likely review questions

**Q: Why did you choose this project?**  
A: It combines full-stack development, database design, networking and a path towards evidence-based intelligent operations. It addresses a practical administrative workflow.

**Q: What does Online or Offline mean?**  
A: It describes the result of a bounded ICMP check. A response indicates reachability at that moment. No response can be caused by filtering, packet loss or configuration and does not prove that the device is powered off.

**Q: Why use MongoDB?**  
A: The application stores related device, monitoring and incident documents with flexible fields and references. Mongoose provides schema validation and structured access.

**Q: What is the role of Python?**  
A: Python runs the system ping utility with bounded arguments and returns a structured JSON result to the Express backend.

**Q: Is the diagnostic module an AI agent?**  
A: The current implementation is rule-based diagnostic guidance using stored monitoring evidence. It is not an LLM-based autonomous agent. Agent orchestration is planned and will be added only after the core workflow is reliable.

**Q: How do you prevent unsafe monitoring?**  
A: The API monitors only registered device addresses, performs one bounded ICMP check per request and does not provide network-wide discovery or configuration changes. Demonstrations use loopback or authorised lab targets.

**Q: What are the current limitations?**  
A: ICMP only indicates network reachability; there is no SNMP telemetry or service-level health check yet. The diagnostic rules are basic, audit logging and report generation are pending, and the project is not deployed for production use.

**Q: What will you do next?**  
A: Complete local validation, capture the demonstration evidence, address defects, and then prioritise audit logging, simulated topology and stronger evidence-based diagnostics.

## Screenshot evidence checklist

Capture genuine screenshots from the running application and terminal:
- [ ] Dashboard with summary cards
- [ ] Device list with at least one lab device
- [ ] Add/edit device form
- [ ] Successful monitoring result
- [ ] Monitoring history with a record
- [ ] Incident creation form
- [ ] Incident card showing severity and evidence
- [ ] Incident status changed to Resolved
- [ ] Backend test output
- [ ] Frontend lint and build output
- [ ] Python unit test output
- [ ] Green CI jobs for the exact review commit

## Demonstration fallback

If the lab network is unavailable, use loopback address 127.0.0.1 for a basic reachability demonstration. Do not fabricate monitoring output or screenshots. If a check fails because the ping utility is unavailable or ICMP is blocked, explain the limitation and show the stored test/CI evidence instead.
