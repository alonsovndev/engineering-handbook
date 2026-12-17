# Containers and orchestration

Use containers for reproducible service packaging, not as a substitute for process isolation or data durability. Follow the existing [release controls](../ci-cd/release-pipeline.md) and [security baseline](../security/README.md).

## Docker baseline

- Use maintained, reviewed base images; pin versions and use digests where reproducibility requires them, with a deliberate update process.
- Use multi-stage builds, a small runtime image and a non-root user where practical. Exclude local credentials and unnecessary files through the build context; use supported build-secret mounts rather than build arguments for secrets.
- Run one primary application process with correct signal handling. Keep configuration external and persist data outside the writable container layer.
- Build, scan and test the candidate artifact; promote an immutable digest rather than rebuilding independently for production.
- Set resource and concurrency limits, distinguish liveness from readiness, and test startup, shutdown and dependency failure.

Use Docker Compose for local integration and selected single-host deployments with explicit risk acceptance. Compose is not a multi-host high-availability scheduler; named volumes alone are not backups.

## Execution platform

| Platform | Appropriate use |
| --- | --- |
| Lambda container | Request/event-driven bounded work; use compatible adapter/runtime |
| ECS Fargate | Long-running containers and workers without managing host nodes |
| EC2 / VM | Host-level control or measured cost benefit with operational ownership |
| Kubernetes | Demonstrated orchestration, portability or platform requirements |

Retain the existing preference for ECS over Kubernetes for AWS container workloads. A learning environment is a valid separate use case, not evidence that production needs a cluster. Evaluate native services before introducing a service mesh or cluster-specific abstractions.

For Kubernetes projects, document namespace and identity boundaries, resource requests/limits, probes, rollout strategy, service accounts, network policies supported by the CNI, secrets delivery and persistent storage. Test disruption, scaling, cluster upgrades and recovery. Do not assume a Deployment makes a database highly available.

Use [Docker build best practices](https://docs.docker.com/build/building/best-practices/), [Kubernetes documentation](https://kubernetes.io/docs/) and [telemetry and health](../observability/telemetry-and-health.md).
