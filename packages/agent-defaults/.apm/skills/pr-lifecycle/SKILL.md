---
name: pr-lifecycle
description: >
  Create or manage a pull request, keep its title and description current,
  monitor CI and merge when ready. Also use to evaluate, address or reply
  to PR feedback, including a single comment, or wait for CI or Copilot review.
---

# PR Lifecycle

## Repository rules

Follow repository conventions. Always read the applicable `CONTRIBUTING`
guides. When creating or updating a PR, use the repository's matching PR
template if one exists. Preserve its sections and answer required questions.

If a skill or reference is missing or unreadable, tell the user and continue.
Defer only actions that depend on checks or approvals you can't verify.

## Scope

Confirm the host (including any port), repository and PR. Resolve bare PR
numbers only in the active repository. Ask rather than guess. Don't repeat
a write unless you know it didn't take effect.

A request to **manage a PR end to end** authorizes marking it ready and
[merging it](references/feedback.md#phase-7--merge-when-ready) once repository
rules and [review requirements](references/feedback.md#review-priorities) are
met. This includes a PR you create for that task. No separate confirmation
is needed.

Stay within the request. Don't merge if the scope is unclear or limited to
opening a PR. Leave draft-only requests in draft. A merge request includes
marking ready first, but a ready-only request ends there. [Status checks
and waits](#standalone-waits) are read-only.

Use `git-publishing-safety` for commits, history changes and publication.
Start a new PR at Phase 1 or go to [existing PRs](#existing-pr-entrypoint).

## Keep the PR current

Use `acting-on-behalf` for participant checks and all PR writing, including
edits and replies.

Give reviewers enough context to understand the problem and why it matters.
Explain **how** the changes address it. Don't narrate the diff line by line
or turn the description into a commit log.

When opening or taking over a PR, after every push or newly observed commit,
and before marking ready or merging, compare the [title](#title-format) and
description with the **full current diff**. Update stale fields, or flag them
if editing is out of scope. Preserve the author's context, tracking links
and unrelated edits. Get any required approval and verify the update.

## Existing PR entrypoint

This skill owns all existing-PR feedback, CI, and merge-readiness phases.

For feedback alone, go straight to [Phase 6](references/feedback.md).
Handle only the requested comments and actions. An assessment is read-only.

For other requests on merged or closed PRs, report the state and stop
without cleanup. Start managing open PRs at Phase 4:

- For a draft, follow the [draft decision flow](references/draft-review.md).
- Use [CI and Copilot review](references/readiness.md) for Phases 4–5 and
  [feedback and merge](references/feedback.md) for Phases 6–7.
- After new commits, [refresh the PR](#keep-the-pr-current) and recheck CI
  and feedback. Don't repeat work on unchanged evidence. After 10 iterations
  report unresolved items and stop.
- Stop on closure or a user stop request. If the PR merges during management,
  follow [cleanup](references/cleanup.md) (Phase 8).

## Standalone waits

Stay read-only. For bounded waits, use `watch-ci` for CI or
`wait-for-copilot-code-review` for Copilot when available for this target.
For a status request or unavailable helper, check once: read CI status or
both review requests and submitted reviews. Use
[Phase 5](references/readiness.md#phase-5--wait-for-copilot-code-review)
to distinguish current reviews from pending or outdated ones.

If asked for a preview, report staging unavailable. Don't create or reuse
a preview or run PR code as a fallback.

## Phase 1 — Local preparation

Keep the task, branch, base revision, checks, findings and next step local.
No PR number is needed. Do not push or open even a draft before acceptance.
Research stays read-only. If publication is restricted or deferred, finish
the authorized local work and report what's pending.

## Phase 2 — Implementation & gates

Keep the assigned implementer. Validate the completed change against the
request. Run `adversarial-review` through `review-fix-loop` on the exact
diff and acceptance criteria. Pass the caller's `explicit_multi_review`
JSON boolean unchanged. Apply the loop's specialist selection, run selected
reviews and record decisions locally.

Only an explicit user waiver skips adversarial review. Record it in the
PR body or handoff. Incomplete required reviews, unresolved blockers or
major findings, and exhausted retries block publication. On resumption,
verify acceptance still covers this diff. Changes invalidate acceptance;
rerun affected checks and reviews.

## Phase 3 — Create draft PR after local acceptance

1. Confirm the source and target branches and reuse an existing PR rather
   than opening a duplicate.
2. Confirm publication is authorized. Push the task branch if needed and
   verify the published changes match the reviewed diff.
3. Open a **draft PR** with an accurate [title and description](#keep-the-pr-current)
   unless repository guidance requires opening ready after its checks pass.
4. Verify creation and record the number and URL. Continue with the
   [existing PR entrypoint](#existing-pr-entrypoint) within the requested scope.

## Title format

Before creating, editing or marking a PR ready, check the repository's
title format and `git-publishing-safety`'s **PR title length** rule.

If the repository has no format, use Conventional Commits for new or updated
titles. Choose the type from the diff, a scope only when useful and `!`
only for intentional breaking changes under the repository's release rules.

`^(feat|fix|docs|refactor|test|chore|ci|perf|build|revert)(\([^()\s]+\))?!?:\s+\S.*`
