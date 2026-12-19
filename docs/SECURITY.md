# Security and Responsible Network Testing

NetOps360 AI is an academic prototype. The default test environment is a simulated network or a lab network for which the project operator has explicit permission.

## Supported testing boundary

- Test only simulated devices or explicitly authorised systems.
- Use a documented allowlist of target IP addresses.
- Start with availability and basic read-only diagnostics.
- Use synthetic inventory and incident data in demonstrations.

## Prohibited project use

- Unauthorised network scanning, probing or access attempts.
- Disruptive tests against production systems.
- Automatic configuration changes without explicit human approval.
- Publishing credentials, access tokens, private keys or sensitive network diagrams.

## AI-generated analysis

AI output can be incomplete or incorrect. Reports must reference the monitoring evidence used, clearly label hypotheses and be reviewed by a human administrator before operational decisions are made.

## Secret handling

- Store secrets in local `.env` files.
- Commit only safe placeholders in `.env.example`.
- Rotate any credential that has accidentally been committed.
- Avoid placing sensitive logs, real IP inventories or personal data in public issues.

## Reporting a security concern

Do not publish exploitable details or real institutional network information in a public issue. Resolve the exposure first and use a private, authorised reporting channel where available.
