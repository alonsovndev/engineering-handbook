---
sidebar_position: 2
---

# Commit messages

Write commits in the [Conventional Commits](https://www.conventionalcommits.org/) format so readers can identify the intent of a change from its subject.

```text
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

## Types

| Type | Use |
| --- | --- |
| `feat` | New behavior |
| `fix` | Bug fix |
| `docs` | Documentation only |
| `style` | Formatting, no logic change |
| `refactor` | Neither a feature nor a fix |
| `perf` | Performance improvement |
| `test` | Add or change tests |
| `build` | Build system or dependencies |
| `ci` | CI configuration |
| `chore` | Maintenance that touches no source or tests |
| `revert` | Revert an earlier commit |

## Rules

- Write the description in the imperative, lowercase, without a trailing period, at most 100 characters: `fix(api): handle null project owner`.
- One logical change per commit. A bug fix and an unrelated enhancement are two commits.
- Explain why in the body when the diff does not make it obvious.
- Mark breaking changes with `!` after the type or scope, or a `BREAKING CHANGE:` footer.
- Reject generic subjects such as `update files` or `wip`.
- Never commit secrets, credentials, or `.env` files.
- Do not add AI or tool co-author trailers (`Co-authored-by: ...`). The person who commits owns the change. See [ADR-007](../adr/adr-007-main-only-git-workflow.md).
- Do not bypass hooks (`--no-verify`). Fix the failure instead.

## Examples

A focused fix needs a specific subject:

```text
fix(api): handle null project owner
```

A breaking change identifies both the contract change and what callers must do:

```text
feat(api)!: require cursor pagination for project lists

Offset pagination cannot keep results stable while projects are added.

BREAKING CHANGE: replace page and page_size with cursor and limit.
```

### Working commits and squash history

Use focused commits while developing and responding to review. A PR might contain `feat(export): add CSV export`, followed by `test(export): cover empty results`. These commits help reviewers understand the work.

At merge, the PR becomes one commit on `main`. Its subject describes the complete change, such as `feat(export): add CSV export`, and comes from the [PR title](./pull-requests.md#title). Preserve breaking-change details and relevant issue references in the final squash message. Intermediate commits remain visible in the PR; their individual ancestry is not preserved on `main`.

## Choosing a merge method

Consider a working branch with three related commits: implementation, tests, and review fixes.

```mermaid
flowchart TB
  subgraph squash["Squash (standard)"]
    direction LR
    S0[main] --> S1[One new commit for the PR]
  end
  subgraph merge["Merge commit"]
    direction LR
    M0[main] --> M4[Merge commit]
    M0 --> M1[Implementation] --> M2[Tests] --> M3[Review fixes] --> M4
  end
  subgraph rebase["Rebase and merge"]
    direction LR
    R0[main] --> R1[Implementation] --> R2[Tests] --> R3[Review fixes]
  end
```

| Method | Result on main | Trade-off |
| --- | --- | --- |
| Squash | One new commit for the entire PR | Intermediate commits are not separately reachable from main |
| Merge commit | Original commits plus a merge commit | Preserves ancestry, including intermediate commits |
| Rebase and merge | Each commit replayed with a new SHA | Linear history, but more than one commit per PR |

Use squash for normal PRs, including AI-assisted work: implementation, tests and review corrections belong to the same accepted change. Keep PRs small and independently verifiable so results remain useful for bisect, revert, and cherry-pick. A revert changes source code, not an already deployed artifact or database state; follow the [release recovery controls](../ci-cd/release-pipeline.md#rollback-and-recovery).

A squash creates a new commit, not a merge of the original branch ancestry. Do not reuse a merged working branch: start a new branch from updated main. Before manually deleting a branch, check the merged PR and confirm that any subsequent work is preserved; ancestry checks alone are insufficient after a squash. A merge of main into an open working branch remains valid and does not change the squash-only integration rule.

Merge commits may be appropriate for an external repository that follows a different contribution model or where preserving a long-lived branch's ancestry is required. Rebase-and-merge may suit repositories that preserve meaningful individual commits in a linear history. Neither is an alternative for ordinary PRs in repositories adopting this handbook. Exceptions that change the standard require a documented decision; the [isolated production hotfix](./hotfixes.md) is a release-origin exception, not a general merge-method exception.

## Enforcement

Configure the format check locally with a `commit-msg` hook and in CI on pull request titles. The hook checks only the subject line and lets Git-generated `Merge ...` and `Revert ...` messages through. With squash merging, also check the final commit message against the [PR conventions](./pull-requests.md#title).

The handbook's current `Build` workflow checks types and builds the site; it does not validate PR titles or install a commit hook. Automated commit/title enforcement here is **TBD**; review the title and final squash message manually until configured.

The following hook checks subject structure and description length. It does not enforce every writing rule above, inspect breaking-change footers, or validate PR titles.

```bash
#!/usr/bin/env sh
subject=$(head -n 1 "$1")
pattern='^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(\(.+\))?!?: .{1,100}$'
case "$subject" in
  "Merge "*|"Revert "*) exit 0 ;;
esac
if ! printf '%s\n' "$subject" | grep -qE "$pattern"; then
  echo "Commit subject must follow Conventional Commits: <type>[scope]: <description>" >&2
  exit 1
fi
```

For frontend repositories, install it through Husky as `.husky/commit-msg`. For Python repositories, use `pre-commit` with a Conventional Commits hook. TBD: pick one Python hook for the FastAPI template.
