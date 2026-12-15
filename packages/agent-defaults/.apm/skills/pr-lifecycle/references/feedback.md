## Phase 6 — Process review feedback

Use `human-interaction-safeguard` for authoritative retrieval, complete
pagination, actor classification, and all `HUMAN_STOP` behavior. Incomplete
retrieval remains `HUMAN_STOP`; do not classify by login or split a chain.

A new or changed `HUMAN_STOP` interaction pauses the current PR lifecycle and
returns control to the user, even if other chains are clean bot/app chains.
Do not process clean chains or dispatch fixes in the same iteration.
`AUTOMATION_FLOW` routes to `pr-feedback-review`.

Any human, unknown, missing, or unverified actor taints the entire chain as
`HUMAN_STOP`. A later, separate, explicit
implementation instruction may authorize code/config/test work only; it does
not authorize a reply or resolution. A reply still requires the canonical
single-reply confirmation for one described reply, and that confirmation does
not authorize implementation, resolution, or merge.

Only after every relevant chain is fully retrieved and classified, with no
pending hand-back, may supported findings from `AUTOMATION_FLOW` chains enter
`review-fix-loop` through the bot/app path. Pass them as `accepted_findings` with the reviewer
(`adversarial-review`), exact diff scope, task/acceptance context, and the
unchanged caller-derived `explicit_multi_review` boolean. The loop must not
repeat its initial intake review for these findings, but it must perform the
required post-fix review. A Phase 5 review alone never authorizes a change.

Before changing files, verify the PR is still open and recheck the active
repository, worktree, branch, local changes, and PR head against the latest PR
state. Follow [checkout recovery](readiness.md#task-branch-sync) if the
checkout is dirty or mismatched.

Keep review-driven fixes limited to supported, actionable findings. Do not add
drive-by refactors or unrelated improvements. If a valid fix needs broader
scope, stop and ask the user before expanding it.

After pushing fixes, do not automatically notify or re-request a reviewer.
Only do so when explicitly authorized by the user or required by repository
guidance. A repository requirement to re-request must meet
[Existing PR write authority](../SKILL.md#existing-pr-write-authority).
Apply `human-interaction-safeguard` and
`acting-on-behalf`. If notification is not authorized, skip it and continue the
authorized lifecycle by rerunning Phase 4. Stop only when another gate requires
user input or an action lacks authorization.

For a permitted reviewer request, bind the exact PR and reviewer.

Re-run Phase 4 after any push. For a draft, follow the
[draft decision flow](draft-review.md) for all feedback exits in place of
generic loop routing.

### Human hand-back

When pausing, record the exact host, repository, PR number, head/base SHAs
and base name, and the complete classified interaction state (surface, IDs,
actors, bodies, review state, and thread resolution as applicable). Follow
`human-interaction-safeguard` for the warning and any scoped reply.

After the user handles the interaction, or after a permitted reply is
verified posted and its resulting chain classifies as `HUMAN_STOP`, the user
may explicitly tell the agent to resume the existing lifecycle and identify
the interaction as handled or as requiring no agent follow-up. A verified
`User` approval with no actionable feedback can be handed back as review
evidence only. Neither a public approval, thread resolution, nor the
permission or receipt for one reply is by itself a hand-back.

Restart at Phase 4 read-only. Refresh the PR, policy, checks, and every
feedback surface, with complete pagination and fresh classification. Take no
write, including task-branch sync, a required-check fix, a push, a review
request, or a reply, until this hand-back check passes. Match the
user's hand-back to the current PR tuple and the exact interaction state,
including the observed approval, posted reply, or user handling. Do not
accept drift beyond the identified handling. Record the refreshed state as
handled only if it matches and no actionable finding, pending reply, or
unresolved clarification remains in it. An unresolved thread alone is not
a blocker after this hand-back, but an independent rule requiring thread
resolution still applies. Recheck that state on every later feedback read.
A new or changed interaction, changed PR tuple, lost hand-back evidence,
unknown actor metadata, or incomplete retrieval blocks continuation.
Never accept a hand-back for unverifiable evidence.

Hand-back resumes only the already authorized lifecycle. It does not change
`HUMAN_STOP` classification or authorize any interaction-derived fix, reply,
or resolution. Keep those actions behind their own scoped authorization.
It does not grant mark-ready or merge authority or replace readiness gates.

## Phase 7 — Loop exit conditions

Before evaluating the exit condition, confirm that required checks passed on
the current head or its verified generated merge commit for that head/base.
Do not take a separate Phase 4 snapshot here; the two ordered snapshots below
are the authoritative readiness evidence. Only a Copilot review that
counts as current-head coverage must match the head SHA;
earlier reviews do not count as coverage, and their findings must be
revalidated against the current diff. Keep the head SHA, base SHA, and base
name from the Phase 4 values accepted at Phase 5 entry. Both final snapshots
must match that tuple. If any value changes after the Phase 5 outcome, rerun
Phase 4 and re-evaluate Phase 5 for the new PR diff; do not carry over review
coverage or timeout evidence from the prior tuple.
Copilot review is accounted for only when a current-head review was processed,
the Phase 5 10-minute wait ended without a current-head review, the repository
does not use Copilot review, or the user explicitly asked to skip it. When
reporting readiness after a timeout or skip, state which occurred. The PR must
remain open and non-draft, all required checks in the fresh result set must
pass, and the pre-merge eval check below must pass or be waived.
`mergeStateStatus` must be `CLEAN` or `UNSTABLE` with verified required-check
policy and results, or `BEHIND` with every applicable strict/up-to-date
requirement verified false. Otherwise, do not report it ready and continue
only through the existing bounded steps or report blockers.

**Pre-merge eval check.** Eval workflows may not be required checks yet, so
required-check results alone can miss them. Identify eval workflows by their
definition, not by a display name alone. An eval workflow applies if it has
an eligible eval run or its `pull_request` trigger matches and its execution
policy permits evals for this PR. Check base-branch and path filters and
documented lint-only paths. A skipped eval job that should have executed
does not pass.

For each applicable workflow, resolve the PR's current test-merge SHA using
Phase 4's merge-ref and two-parent verification against the current base and
head SHAs. An absent, unverifiable, or mismatched merge ref blocks the eval
check. Look for runs on both the PR head and verified test-merge SHAs,
independent of which SHA governs required checks. A run is eligible only if
its workflow ID and path match the definition, its event is `pull_request`,
its `head_sha` matches one of those SHAs, and GitHub's run or check-suite
metadata associates it with this PR number, head repository and revision, and
base repository and ref. A matching SHA or head branch alone does not
establish PR identity or prove what was checked out. Ignore pushes,
dispatches, and runs verified to belong to another PR; they cannot satisfy
this gate or supersede an eligible run. Treat a candidate `pull_request` run
whose PR identity cannot be verified as unavailable, not passing. Skip this
check only when the evidence establishes that no eval workflow applies.

Within each applicable workflow, select the most recently created eligible run
and use its latest attempt. Read the attempt and all its job pages from
`repos/{owner}/{repo}/actions/runs/{run_id}/attempts/{attempt_number}` and
its `/jobs` subresource. Identify eval execution from the bound workflow
definition, and match the attempt and those jobs to the run and its Actions
checks using that eval run's indexed `head_sha`, whether the PR head or the
test-merge SHA. Match each job's `check_run_url` to the check ID, the check's
`check_suite.id` to the eval run's `check_suite_id`, and both check and job
`head_sha` to the eval run's indexed SHA. Verify the check's Actions producer
and bound repository. Do not apply the required-check governing-SHA selection
to eval association. Indexed SHA association does not replace checkout
verification against the current test merge below.
A lint or report job cannot stand in for an eval job.
Require the attempt and each eval-execution job to complete with `success`,
with proof that the job evaluated the verified test merge and accepted the
native verdict under the repository's diagnostic policy.

For these package evals, verify that the workflow definition at that revision
checks `git rev-parse --verify HEAD` against the event SHA immediately before
running evals. Also verify the final verdict step requires successful native
validation and consistent action outputs: `passed` means validator status 0
and an action verdict of `passed` with step outcome `success`;
`diagnostics-only` means status 10 and an action verdict of `failed` with
step outcome `failure`. Status 10 accepts only the repository-approved
diagnostic assertion failures, never required grader failures, missing
results, or execution errors. A failed raw verdict without this verified
diagnostic-only classification does not pass.
Use this `jq -e` filter for each identified eval-execution job
object, with the verified test-merge SHA as `$merge` (`--arg`) and the bound
latest attempt object as `$run` and its matching check-run object as `$check`
(`--argjson`):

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

For other workflows require equivalent checkout and accepted-verdict
evidence from the same attempt and job. Missing evidence or an old test
merge does not pass, even when the PR head is unchanged. Do not fall back
to an older passing attempt or assume rerunning an old run will test a new merge.

Poll applicable eval runs independently of required checks, even when the
required-check set is empty. Reuse only Phase 4's 10-minute timeout and
30-second interval: refresh the PR tuple and verified merge, both candidate
SHAs' workflow runs, and the selected latest attempts, jobs, and checks until
every applicable eval passes. A workflow with no run yet is pending. A
terminal non-passing result blocks; a timeout leaves pending evals blocked.
A pending, unavailable, or non-passing result blocks both
reporting ready to merge and merging. Report the workflow, its status, and a
run link when available. Do not dispatch a fix unless the user asks; an eval
failure is not a required-check failure. Only the user can waive this check
for a named eval run. In both final snapshots include the verified merge SHA
and parents, run-to-PR binding, attempt, job results, and verified checkout
and verdict evidence. Any change invalidates prior evidence.

Before reporting readiness, take two consecutive complete snapshots. In each,
record opening PR state, draft status, head/base SHAs, base name, merge state,
and the complete review-request set; retrieve complete policy/check evidence
and all review, comment, and thread pages. Repeat policy/check and feedback retrieval, then finish with fresh PR state,
draft status, head/base/base-name, and merge state reads plus a fresh complete
reviewer-set read. Retrieve and classify all feedback surfaces again after
those closing reads, then retrieve complete policy/check evidence once more.
Finish with one final PR-state and reviewer-set read after those final
evidence reads. Compare the closing and final PR/reviewer reads with the
opening values, the final feedback with the earlier feedback sets, and the
final policy/check evidence with the earlier policy/check evidence; any
observed change invalidates the snapshot. Use
`human-interaction-safeguard` and the [human hand-back gate](#human-hand-back)
on every feedback read. An unhandled or changed `HUMAN_STOP` interaction
discards the snapshot and returns control; actionable feedback discards it for Phase 6.
Never reply, resolve, or fix feedback inside a snapshot. Fail closed on any
incomplete page.

Canonicalize and compare sorted readiness-relevant fields:
policy rules, required contexts/producers and strictness; selected governing
SHA and any generated merge SHA/verified parent SHAs; check attempts, results,
and workflow events; review/comment IDs, states, bodies, and actor types;
thread IDs, resolution, and comments; and reviewer type-qualified IDs.
Within each snapshot, compare opening/closing PR and reviewer state, the
repeated policy/check evidence, and feedback sets. Across snapshots, compare
those same sets and PR state; also compare both snapshots' head/base/base-name
tuple with the tuple accepted at Phase 5 entry. Any mismatch or observed state
change invalidates both snapshots and requires a new pair. Reads are
sequential, not atomic; readiness does not guarantee GitHub cannot change
after the last read.
If Phase 5 used a review for coverage, both final snapshots must still contain
that review as current-head eligible with the recorded state and actor
metadata. If it becomes missing, dismissed, pending, stale, or unverifiable,
rerun Phase 4 and Phase 5 for that tuple or report the blocker; do not rely on
the earlier outcome.

Do not report ready while an actionable finding or unresolved clarification
remains. A rebutted thread is handled for readiness after its permitted,
evidence-based reply is posted through `pr-feedback-review` and
`acting-on-behalf` and the refreshed chain still classifies as
`AUTOMATION_FLOW`. An agent's reply classified as `User` taints the chain as
`HUMAN_STOP` and requires human hand-back before readiness. Agent authorship
does not exempt the reply from actor classification. Only a handled thread
may remain unresolved, and only when no independent resolution rule blocks
readiness. Stop rather than report ready after 10 iterations.

| Condition | Action |
|-----------|--------|
| Two consecutive fresh snapshots agree: PR open and non-draft; all required checks pass on the selected SHA; the pre-merge eval check passes or has a user waiver; Copilot review matches that head or is skipped/timed out; feedback is handled under the rules above; `mergeStateStatus=CLEAN` or eligible `UNSTABLE`, or `BEHIND` with every applicable strict/up-to-date requirement verified false | Report ready to merge, or proceed to the merge write gate below if explicitly authorized |
| Head changed or required-check evidence is stale | Rerun Phase 4/5 for the current head; revalidate earlier findings against the current diff; do not report ready |
| Required CI is still pending after the bounded wait | Report pending checks and stop; do not report ready |
| Phase 5 wait for current head is still active and no current-head review has appeared | Continue the bounded wait; do not report ready |
| PR merged | Phase 8 (cleanup) |
| PR closed | Notify user, stop |
| User says stop | Stop |
| 10 iterations reached | Stop, report unresolved items |

Yield control between iterations.

Merge only with explicit user authorization for the bound PR after fresh
non-draft Phase 7 snapshots pass. Apply `acting-on-behalf`'s write preflight
and existing-PR safety checks, and recheck the open non-draft PR and accepted
head/base tuple immediately before the write. Require the merge operation
to atomically enforce the accepted head SHA, base ref, and base SHA for the
bound PR. Alternatively, require an independently enforced freeze that
prevents head changes, base advancement, and retargeting from the final
snapshot through the write. A last read or an expected head SHA alone does
not protect the base. If neither guarantee can be verified, report readiness
for the verified tuple only and leave the merge to the user. Follow the
shared GitHub routing rule; do not bypass protections, enable auto-merge
as a substitute, or repeat an uncertain write. Verify the merge result
before reporting it or entering Phase 8.
