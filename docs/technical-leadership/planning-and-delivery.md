---
sidebar_position: 4
---

# Planning and delivery

Translate product outcomes into small verifiable changes. Avoid treating estimates as commitments when requirements, dependencies or technical risks are uncertain.

## From outcome to work

1. Clarify the user or business problem, success criteria, scope and non-goals.
2. Identify dependencies, data and security requirements, operational impact and uncertain assumptions.
3. Separate discovery from implementation when uncertainty is substantial.
4. Break work into vertical slices with independently testable acceptance criteria. Keep refactors and unrelated improvements separate.
5. Agree on sequencing, ownership and capacity with the team. Limit concurrent work and expose blocked items.
6. Review completed behavior against acceptance criteria and record release evidence.

Use the existing [engineering lifecycle](../ai-development/lifecycle.md), [definition of done](../ai-development/definition-of-done.md) and [release controls](../ci-cd/release-pipeline.md). A merged PR is not proof that a feature is deployed or delivering the expected outcome.

## Example work item

```markdown
Title: Resume an interrupted data import

Outcome: An operator can retry an interrupted import without duplicates.

Given a partially processed import
When the operator retries it
Then processing resumes from a durable checkpoint
And previously committed records are not duplicated

Out of scope: Replacing the ingestion platform.
Evidence: Failure/retry integration test and documented recovery behavior.
```

Adapt the level of detail to the task. Include nonfunctional acceptance criteria where relevant. Estimates should communicate uncertainty and assumptions; update forecasts when new evidence appears.

## Communication

Use a short asynchronous update or meeting appropriate to the team:

- Completed outcomes and evidence.
- Next priority and expected result.
- Blockers, impact and decision needed.
- Changes to scope, risks or forecast.

Bring stakeholders options when delivery is at risk: reduce scope, change sequencing, resolve dependencies or move the date. Do not silently remove security or verification gates to preserve a forecast. Maintain a sustainable pace and protect focused work.
