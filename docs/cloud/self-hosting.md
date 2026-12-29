# Self-hosting and development platforms

A local server or single VM can support development, test services, personal tools and controlled low-risk workloads. Treat it as infrastructure with an owner, not an unlimited or inherently private cloud.

## Reference boundaries

```mermaid
flowchart LR
  D[Developer] --> V[Private authenticated access]
  V --> H[Managed host]
  H --> A[Trusted services]
  H --> R[Isolated job runner]
  R --> E[Approved external endpoints]
  A --> S[(Persistent storage)]
  S --> B[Independent encrypted backups]
```

This is a logical design. A personal server may run Linux directly or in a VM/WSL environment; validate host restart behavior, networking, filesystem durability and unattended service recovery on the actual platform.

- Restrict administrative access, patch the host and dependencies, use separate service identities and avoid unnecessary public inbound ports.
- Keep trusted application data separate from disposable CI or agent workspaces. Do not grant arbitrary jobs privileged containers, host mounts, Docker socket access, broad credentials or unrestricted access to the private network.
- Run untrusted contributions on isolated disposable runners with minimal tokens and no production secrets. A container alone is not a sufficient sandbox for hostile code; choose a stronger boundary when required.
- Bound CPU, memory, disk, execution time and network access; audit actions and separate approval/publishing from implementation where appropriate.
- Monitor host availability, disk and backup age. Test restore on independent storage and restart after power or OS updates. Follow the [staged observability guidance](../observability/monitoring-platforms.md#prometheus-and-grafana-for-growing-infrastructure) when native metrics cease to be sufficient; use independent availability monitoring for host-level outages.

## Platform engineering

Provide a small paved path: documented templates, common local commands, pinned reusable CI workflows, approved infrastructure modules and clear service ownership. Prefer a repeatable self-service workflow to a complex internal portal before usage warrants one.

Use separate environments and short-lived access for runners, deployments and services. The [AI agent security guidance](../generative-ai/agents-and-mcp.md) and [supply-chain controls](../security/supply-chain.md) apply when agents execute tools or code.

## Production suitability

A home or single-host environment may lose connectivity, power or storage and has a shared failure domain. Compare operator availability, recovery evidence, physical security and total cost with managed hosting. Do not host critical public services or sensitive workloads on such a platform unless the required controls and recovery objectives are demonstrated. Document accepted downtime, RPO/RTO and migration path.
