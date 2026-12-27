---
name: pr-lifecycle
description: >
  Take assigned changes through explicitly authorized endpoints. Also use to
  open or update pull requests, handle feedback, or check or wait for CI or
  Copilot review.
---

# PR lifecycle

Take assigned changes to the endpoint the user explicitly names. A code-change
assignment alone authorizes local implementation and any task-branch push
`git-workflow` allows. It doesn't authorize opening a PR, marking it ready or
merging.
For a task branch in the same repository, open the PR, mark it ready and merge
only when the user explicitly requests those steps. Other source branches or
forks need permission from the user or from owner-maintained rules verified on
the target branch.

Stop at any earlier endpoint the user sets: local changes, a draft,
opening or updating a PR, or marking it ready. "Fix this and open a PR"
ends when the PR is open. A request to merge includes marking ready.
If the scope is unclear or the PR includes work outside the assignment,
ask before marking it ready or merging.

If delegated, take only the PR actions your caller assigns and return the
results.

Status checks, waits and assessments are read-only. Limit waits and report
timeouts. A timeout isn't approval. Don't run PR code as a substitute for
unavailable previews.

## Repository rules

Follow repository conventions. Always read the applicable `CONTRIBUTING`
guides and use the matching PR template. Keep its sections and answer
required questions. Report missing guidance and continue. Defer only
actions that depend on unverified checks or approvals.

Confirm the host, port, repository and PR. Bare numbers refer only to the active
repository. Ask if unclear. Don't repeat a write if its outcome is unknown.

Use `acting-on-behalf` for participant checks, review requests and all PR writing.
Use `git-workflow` for task branches, commits and pushes.

## Open or update a PR

Before publishing, complete requested local reviews and make sure required
local checks and reviews pass on the current diff. Require the task owner's
`consensus-panel` result for an independent `adversarial-review` unless the
user explicitly waives that review. Record any waiver. An incomplete required
review blocks publication. Use `review-fix-loop` to resolve blockers
and major findings. Passing local review alone does not authorize publication
or bypass later CI, remote-review, or readiness gates.

Verify the published changes match the reviewed diff. Reuse an open PR for
the same branches or open a draft unless the repository requires otherwise.

Use the repository's title format or default to Conventional Commits.
Check the full title length separately. Honor repository limits and
exemptions. Otherwise, cap only Conventional titles at 72 characters.

In the description, explain the problem, why it matters and how the
change solves it. Don't list edits line by line.

Keep the title and description in sync with the full diff when opening or
taking over a PR, after new commits and before marking ready or merging.
Preserve the author's context and links. If you can't correct stale fields,
report the blocker.

## Handle feedback

For feedback alone, handle only the requested comments and actions.
Stop managing a PR if it closes unmerged. On closed or already merged PRs,
report the state and limit work to requested assessments and authorized
replies. Follow-up work requires a separate issue or PR.

Read relevant threads in full and consider all feedback during management.
Check claims against the code. Ask for clarification or explain disagreements
with evidence. Leave disputed or unclear threads open.

Get my approval before changing code for another human's feedback. Resolving
a thread needs separate approval if another human participated.

Make fixes on the PR's source branch without disturbing local work.
For authorized fixes from feedback or CI, start `review-fix-loop` with
the change, not another review. Apply the same local checks and reviews
before publishing the update.

Resolve every blocker before merging. A rebuttal alone doesn't resolve one.
Address high-priority concerns unless the reviewer or maintainer explicitly
agrees to defer a nonblocking one. Consider lesser comments, including nits.
Explain deferrals and propose immediate follow-up PRs where useful.

## Manage through merge

Verify current checks and applicable evals for the PR and its target.
Fix only confirmed, in-scope CI failures. Fix failed evals only when asked.

Wait for pending Copilot reviews on drafts and ready PRs unless the user
or repository opts out. Only submitted reviews of the current changes count.
Re-request reviews only at the user's or repository's direction, even after
new commits. Never duplicate a current or possibly pending review.

GitHub's ready API can't require a head or base, and its merge and enqueue
APIs can't require a base. Mark ready, merge or enqueue only after you
verify an independently enforced freeze that blocks head changes, base
advancement, retargeting and changes to checks or feedback from your final
checks through the write. Otherwise, report that the gates passed for the
base and head they covered, and leave that step to the user. If the head or
base changed, repeat the affected gates.

- **Draft:** Unless skipped, request Copilot review once on drafts you
  create or manage through merge. First confirm there was no previous
  request or review on any commit. If unsure, don't request one.
- **Ready:** When authorized, mark ready after draft checks pass, you've
  considered feedback and the review wait ends. Checks waiting only on
  human approval may wait until then, but must pass before merge.
- **Merge:** Required checks and applicable evals must pass. Only the user
  may waive a specific eval where repository rules allow. Meet all other
  repository requirements, including any required approvals and thread
  resolution. Use the merge method or queue GitHub allows. After the final
  gates, merge directly with the head SHA your checks and reviews covered.
  Name the PR and host-qualified repository, such as
  `gh pr merge <number> --repo <host>/<owner>/<repo> --match-head-commit <sha>`.
  Don't enable auto-merge; it checks the head only when enabled. On a
  required merge queue, `gh pr merge` enables auto-merge while checks are
  pending, so enqueue with the GraphQL `enqueuePullRequest` mutation and
  `expectedHeadOid` instead. If no route enforces the head, stop and report
  incomplete. After a ready or merge write, confirm the PR's state and that
  its base and head match what your gates covered. Never bypass
  protections. Report blockers, missing evidence or timeouts as incomplete.

Only clean up after a confirmed merge during management. For this PR, archive
only explicitly authorized sessions or eligible, finished child sessions.
