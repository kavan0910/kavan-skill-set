# Architecture Review Checklists

Use as prompts for investigation, not a box-ticking exercise. Skip what does not apply and say so. Judge everything against the system's real scale, threat model, and team.

## Security

**Trust boundaries and exposure**
- What is internet-facing? Is the attack surface minimal (WAF, API gateway, private subnets for data stores)?
- Are trust boundaries explicit between clients, services, third parties, and tenants?

**Authentication and authorization**
- Central identity provider vs ad hoc auth? Token lifetime, rotation, revocation, session handling.
- Authorization enforced server-side at every layer, not just at the edge? Least privilege, RBAC/ABAC model clarity.
- Service-to-service auth (mTLS, workload identity, signed tokens) rather than network location alone.
- Multi-tenancy isolation: can tenant A reach tenant B's data via a missing filter or shared cache key?

**Data protection**
- Encryption in transit and at rest; key management and rotation (KMS/HSM).
- Classification of PII/PCI/PHI; where it flows, where it is logged, how long it is kept.
- Backups encrypted and access-controlled; deletion and retention honored (GDPR/CCPA as applicable).

**Secrets and configuration**
- Secrets in a manager, not in repos, images, env dumps, or CI logs. Rotation story.

**Application and API**
- Input validation, output encoding, SSRF/injection exposure, rate limiting, abuse controls.
- File upload and deserialization paths. Webhook verification.

**Supply chain and infrastructure**
- Dependency and image scanning, pinned versions, signed artifacts, CI/CD permissions and branch protection.
- IAM scope of CI, runtime roles, and humans. Network segmentation, egress control.

**Detection and response**
- Audit logging for sensitive actions, tamper resistance, alerting, incident runbooks.

**Common architectural red flags:** shared database across services with broad credentials, flat network, long-lived static keys, admin endpoints on public ingress, authz only in the frontend, one secret for all environments.

## Scalability

**Load model**
- Current and projected traffic, data growth, peak-to-average ratio, tenant skew. What is the next 10x?

**Statelessness and horizontal scaling**
- Are compute tiers stateless (sessions, uploads, in-memory caches externalized)? Autoscaling signals and limits.

**Data tier**
- Single-writer bottleneck? Read replicas, partitioning/sharding strategy and shard key quality, hot partitions.
- Schema and index fitness for query patterns; unbounded tables; long transactions; lock contention.

**Asynchrony and decoupling**
- Work that should be queued but runs inline. Queue depth handling, backpressure, idempotency, dead-letter handling, ordering needs.

**Shared choke points**
- Single points of throughput: one DB, one broker, one cache, one third-party API, one leader.
- Connection pool exhaustion, fan-out amplification, thundering herd, N+1 across service calls.

**Multi-region and growth**
- Data residency, replication lag, failover model, cost of going multi-region and whether it is needed.

**Organizational scaling**
- Can teams deploy independently? Are boundaries aligned to ownership, or is it a distributed monolith?

**Common red flags:** sticky sessions, cron jobs that run on every instance, synchronous chains of 4+ services, unbounded fan-out, global locks, a "god" table.

## Performance

**Latency budget**
- Critical paths and their p50/p95/p99 targets. Where does time go (network hops, serialization, DB, third parties)?
- Hop count and chattiness between services; sync calls that could be parallel or async.

**Data access**
- Query patterns vs indexes, N+1, over-fetching, missing pagination, large payloads, ORM pitfalls.
- Caching strategy: layers (CDN, edge, app, DB), keys, TTLs, invalidation correctness, stampede protection, hit rate.

**Compute and I/O**
- CPU-bound vs I/O-bound hotspots, blocking calls in event loops, cold starts, GC pressure, resource limits and requests.
- Batch vs stream processing choices; bulk operations; compression; protocol choice (HTTP/2, gRPC, binary formats).

**Frontend and delivery** (if relevant)
- CDN usage, asset size, rendering model (SSR/CSR), API call waterfalls.

**Measurement**
- Are there SLOs, profiling, tracing, load tests, and baselines? If not, the first recommendation is to measure; avoid speculative optimization.

## Reliability and resilience (when relevant)

- SPOFs, redundancy across zones, failure domains and blast radius.
- Timeouts, retries with jitter and budgets, circuit breakers, bulkheads, graceful degradation.
- Idempotency and exactly-once illusions, partial failure handling, saga/compensation for multi-step workflows.
- Backup, restore tested (RTO/RPO stated and proven), disaster recovery.
- Deployment safety: canary/blue-green, rollback, schema migration compatibility, feature flags.

## Data architecture

- System of record per entity; duplicated or conflicting sources of truth.
- Consistency expectations (strong/eventual) and whether the design matches them.
- Schema evolution, contract versioning, event schemas, data lineage, analytics separation from OLTP.

## Operability

- Logs, metrics, traces correlated; actionable alerts tied to SLOs; on-call burden.
- Environment parity, config management, IaC drift, runbooks, dependency map, cost of running and debugging.

## Maintainability and evolution

- Module boundaries and dependency direction, cyclic dependencies, coupling via shared DB or shared libraries.
- Over- or under-engineering for team size. Build/test/deploy cycle time.
- Documentation and ADR presence, bus factor, upgrade path for frameworks and runtimes, tech-debt hotspots.

## Cost

- Biggest cost drivers (compute, data transfer, storage, managed services, third-party APIs, licenses).
- Over-provisioning, idle environments, egress patterns, unbounded log/metric retention, cost per tenant/request.
- Whether a recommendation's run cost and people cost are justified by its benefit.
