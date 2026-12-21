## Phase 6 — Process review feedback

### Feedback evidence

During PR management, read all reviews, inline and conversation comments.
Read each relevant thread in full, including replies. Report gaps and
recheck the conversation after a pause.

Use `acting-on-behalf` for participant classification, partial reads and
replies. If unavailable, continue investigating but defer code changes,
posting and thread resolution.

Check each requirement, question or suggestion against the current code
and repository guidance. Verify automated feedback too. If unclear, ask a
focused question. If you disagree, explain the evidence. In either case,
leave the thread open.

On a merged or closed PR, stop after the assessment and any permitted
replies. Follow-up work requires a separate issue or pull request.

### Review priorities

- Resolve every blocker before merging, regardless of severity. A rebuttal
  alone doesn't resolve a blocker.
- Address high-priority concerns before merging unless the reviewer or
  maintainer explicitly agrees to defer a nonblocking concern.
- Consider every nonblocking medium, low or nit comment. Make worthwhile
  changes here or plan an immediate follow-up PR, especially for work
  outside the task.

### Act on feedback

Changing code, replying and resolving a thread need separate decisions.

- **Change code:** Summarize concerns raised by another human and get my
  approval before editing. My feedback and automation need no extra approval.
- **Resolve a thread:** Get my separate approval if another human participated
  anywhere in the thread. Otherwise no extra approval is needed.

For supported, authorized fixes in this PR, use the
[PR branch](readiness.md#task-branch-sync). Pass the fixes once as
`accepted_findings` to `review-fix-loop` with
`adversarial-review`, the diff, task, acceptance criteria and unchanged
`explicit_multi_review` boolean. Skip duplicate intake, not post-fix review.
Verify the smallest appropriate fix before explaining it to the reviewer.

After new commits, [update the PR](../SKILL.md#keep-the-pr-current). Don't
automatically re-request review. Report actions, verification and pending
decisions. For follow-ups, include the reason and any agreement to defer.

**For feedback alone, stop here.** During PR management, return to Phase 4
after new commits. Otherwise return drafts to the [draft flow](draft-review.md)
and non-drafts to Phase 7.

## Phase 7 — Merge when ready

Before reporting readiness or merging, confirm:

- GitHub shows the open, non-draft PR can merge or enter the queue.
  Check for conflicts and any required branch update.
- The [title and description](../SKILL.md#keep-the-pr-current) match the diff.
- All repository requirements are met, including required CI, approvals,
  conversation resolution and any [applicable evals](#pre-merge-eval-check).
- You've handled the latest feedback according to the
  [review priorities](#review-priorities).

If anything changed, recheck what's affected. Report unmet or unverified
requirements rather than trying to merge. A review timeout isn't approval.

When [in scope](../SKILL.md#scope), merge using the repository's normal
method or merge queue. Otherwise report readiness. Never bypass protections.
Distinguish queued from merged. Verify the merge before reporting success
or starting [cleanup](cleanup.md).

### Pre-merge eval check

If the repository runs PR evals, check applicable workflows separately,
even when CI lists no required checks. Respect workflow triggers, path
filters and lint-only exemptions. Use the latest attempt of the newest
eligible `pull_request` run for this PR and target, not a push or a run
for another PR.

Confirm each eval job tested the current merge and its verdict passed under
repository policy. A job may be indexed under the head or the test merge;
neither proves what ran. Don't substitute a skipped job, lint or an older pass.
Poll pending runs every 30 seconds for up to 10 minutes. Report missing,
failed or unverified results with a link when available. Only the user can
waive a named run where repository rules allow it. Don't start a fix unless
requested.

For this package's workflows, match the job to its Actions check and run
attempt. Verify the checkout and verdict steps enforce a native pass or
approved diagnostic-only failures, never required failures, missing results
or execution errors. Use `jq -e` on the job with the current test merge
`$merge`, latest attempt `$run` and matching `$check`:

```jq
($merge | test("\\A[0-9a-f]{40}\\z"))
and $run.event == "pull_request"
and $run.status == "completed" and $run.conclusion == "success"
and ($run.run_attempt | type == "number" and . > 0)
and .run_id == $run.id and .run_attempt == $run.run_attempt
and .head_sha == $run.head_sha and $check.head_sha == $run.head_sha
and $check.check_suite.id == $run.check_suite_id
and (.check_run_url | endswith("/check-runs/" + ($check.id | tostring)))
and $check.status == "completed" and $check.conclusion == "success"
and .status == "completed" and .conclusion == "success"
and any(.steps[]?; .name == ("Verify eval checkout " + $merge)
    and .status == "completed" and .conclusion == "success")
and any(.steps[]?; (.name == "Verify native eval verdict passed"
      or .name == "Verify native eval verdict diagnostics-only")
    and .status == "completed" and .conclusion == "success")
```
