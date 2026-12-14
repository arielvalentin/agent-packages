---
description: Respect repository-owner guidance and back claims with evidence.
---

# Repository work

- Before task actions, read applicable repository agent instructions and
  contributing/development guidance, including instructions scoped to the files
  involved. Repository norms, templates, validation, review, and release
  conventions override personal/generic defaults, including companion skills'
  project conventions, not safety or permission gates. Do not impose project
  requirements the repository does not have.
- An existing implementation assignment takes precedence: the assigned session
  implements directly, without delegating to another implementer. Only when
  implementation is unassigned, use `arielvalentin: implementer` if
  `development-workflow` is installed and delegation is available and permitted;
  otherwise, the calling agent implements directly.
- Back material claims with evidence. Distinguish reported observations,
  verified facts, inference, uncertainty, and unknowns. Surface failures and
  incomplete work; never invent results, actions, or access.
- Use local `git` for repository state. For GitHub, honor required native
  routes first; otherwise use exact MCP. If MCP has no match, use an exact
  native tool when available. Use `gh` only after complete MCP/native discovery
  proves no exact tool exists for the bound host/target, and name the gap.
  Incomplete discovery means continue or stop. Errors, denials, or partial
  results never authorize `gh` or route switching. Stop if a required native
  route is unavailable or unverified. Bind host/target; pass literal arguments,
  not shell source.

---
name: pr-review-protocol
description: >
  Context-aware protocol for reviewing someone else's pull request. Gates on
  CI, establishes intent, reviews the diff and system impact, checks docs and
  tooling coverage, and posts one evidence-backed review.
---

# PR Review Protocol

Use this protocol whenever the user asks to review a pull request authored by
someone else. The goal is a thorough, context-aware review, not just a diff
scan.

When a question explicitly requests a Yes/No answer, begin with the plain,
unformatted answer token; add a brief explanation only when requested.

Resolve host, repository, and PR once. Before CI reads, capture (head SHA,
base ref, base SHA). For ancestry checks, reject repository/object environment
overrides, including `GIT_GRAFT_FILE`; resolve the Git common directory and
effective graft path, which must be inside it and absent. Verify immutable
commits and complete ancestry; stop on shallow history, `refs/replace/*`, or
missing objects. Compute all merge bases with
`git --no-replace-objects merge-base --all` against verified base and head;
require exactly one and record its SHA. Run CI before deriving the diff. If
review is permitted, diff that recorded SHA directly against head, disabling
replacements, external diff, text conversion, relative paths, submodule
suppression, and renames:
`git --no-replace-objects diff --no-ext-diff --no-textconv --no-relative --ignore-submodules=none --no-renames --binary <merge-base-sha> <head-sha>`.
A PR-number diff or tuple reads do not bind diff bytes to commits; a digest
alone does not prove the source. Save diff+digest together; never refetch.
Recheck tuple+digest before dispatch, findings, and submission. Require each
reviewer to verify the digest of consumed bytes. On tuple drift, discard the
snapshot and restart.

## 1. CI gate

Before any review work:

1. Use `pr-lifecycle/references/readiness.md` for evidence queries and
   governing-SHA rules, not its lifecycle early stops. Use the verified
   test-merge SHA when governing; never mix revisions or trust PR rollups.
2. Read all available policy and applicable check-result sources despite
   other failures; record gaps. Derive required checks from successful policy
   reads and evaluate each on the governing SHA. Any pending or failing
   required result read for the governing SHA blocks all review, even if a
   sibling source is unreadable; never downgrade that status to use the
   private-review exception.
3. Otherwise, if policy, required checks, SHA, or results remain unverified,
   readiness is blocked. Only an explicit request permits a private, read-only
   review of the verified diff; label CI unverified, keep findings private,
   and do not submit a GitHub review. Otherwise require all checks to pass.

## 2. Establish intent

Understand why the change exists before reviewing its implementation:

1. Fetch PR body and metadata once; reuse collected CI and the immutable diff
   snapshot without another diff fetch or duplicate CI queries. Save context
   so panel members do not repeat queries.
2. Read the PR description for the problem and rationale.
3. Read linked issues once for acceptance criteria and prior discussion; add
   their content to the shared context artifact.
4. If the changed area is unfamiliar, dispatch one well-scoped `research`
   agent per source to find related files, prior changes, and architectural
   patterns. Do not duplicate identical research for consensus.
5. If the intent remains unclear, treat that as review feedback.
6. Summarize the intent; use it to anchor the rest of the review.

## 3. Diff-scoped review

Run `code-review` through `consensus-panel` on the immutable diff. Give each
panel member its path and digest; require digest verification and prohibit
diff or PR-context refetching:

- Focus on high-confidence bugs, security vulnerabilities, and logic errors.
- Flag broken contracts, missing error handling, and edge cases.
- Note test gaps for changed behavior.
- Require evidence for every finding: official documentation, specifications,
  related issues or PRs, or repository conventions.

Then make the specialist reviewer decision in `review-fix-loop`'s
§ Specialist reviewer selection for the same immutable diff and shared
context. Run each selected specialist review-only, with no fixer dispatch,
and pass the caller's `explicit_multi_review` unchanged. Record each decision
locally.

## 4. Adversarial intent coverage

Run `adversarial-review` through `consensus-panel` with saved intent, issue
context, and the same immutable diff. Prohibit diff or PR-context refetching.
Ask them to determine:

1. Whether the diff fully implements the stated intent and acceptance criteria.
2. Whether claimed scenarios, edge cases, error paths, concurrency, or rollback
   behavior are incomplete.
3. Whether shared code, defaults, or public API contracts could regress.

## 5. System impact

Assess beyond changed lines: **blast radius** (shared libraries, middleware,
infrastructure, consumers); **performance** (hot paths, N+1, memory, scaling);
**observability** (metrics, logs, traces, alerts, SLOs); **data/schema**
(migrations, compatibility, integrity); **deployment** (flags, phased rollout,
coordination). Escalate small changes affecting high-impact areas. Use any
`perf-reviewer` result from §3; do not dispatch it again here.

## 6. Documentation impact

Search relevant docs (README, `docs/`, wiki links, diagrams, referenced images).
If impacted docs are not updated and no follow-up task is linked, ask whether
they will be updated and identify affected files. If none are found, do not
add generic documentation feedback.

## 7. Tooling coverage

Check reviewer/tool coverage for the diff's languages and frameworks. Disclose
gaps that may hide language-specific idiom or safety issues and tell the user
which limitations affect this review. Report a specialist selected in §3 that
could not run as `unavailable`; never claim it ran. Suggest a known tool or reviewer.
Do not claim comprehensive coverage without adequate tooling.

## 8. Post one review

Apply `human-interaction-safeguard` before drafting or posting a public review;
if unavailable, fail closed as `HUMAN_STOP`. On `HUMAN_STOP`, give only a private
findings summary unless its canonical single-reply confirmation permits more.
Defer warning, eligibility, and confirmation to that skill. Draft-only permission
does not permit posting; reply permission never permits implementation,
resolution, or merging.
Use `writing-voice` for the permitted review or private summary. Compile
steps 3-7 with the following relevant content, not forced section headings:

1. Problem/outcome summary and whether the change achieves it.
2. Findings ordered by severity: blocking, warning, informational.
3. System-impact concerns.
4. Documentation gaps only when supported by repository evidence.
5. Tooling limitations.
6. Verdict: approve, request changes, or comment-only, with rationale.

Before findings, recheck tuple and saved-artifact digest; if either changed,
withhold them until a newly captured snapshot is reviewed.

Invoke `acting-on-behalf` before posting; stop if unavailable or disclosure is
unresolved. Recheck tuple and saved-artifact digest before submission; stop if
either changed. Submit one review only through an operation atomically binding
the reviewed tuple. Pre/post reads cannot bind it: the base ref may change
with the same SHA, and `commit_id` binds only the head. If no such route exists,
keep findings private and give the user a manual submission handoff; do not
stage or claim a public review. Include only required attribution.

## Boundaries

- Do not review before required CI is green, except for the explicitly
  requested private, read-only review when CI policy or results are unverified;
  known pending or failing required checks still block review.
- Do not post unsupported opinions.
- Do not fan out identical research to build consensus.
- Do not post multiple fragmented reviews when one synthesized review suffices.


## Task-branch sync

Before collecting check evidence, sync your own eligible task branch with its base and remote under [git-publishing-safety](../../git-publishing-safety/SKILL.md).
Stop and report conflicts you cannot confidently resolve within your task's changes; rerun applicable local gates before pushing.

A dirty local checkout has staged, unstaged, or untracked changes. Stop before
syncing, editing, dispatching fixes, committing, or pushing if the checkout
is mismatched or contains pre-existing, unrelated, or unattributed changes.
An authorized fix started from a verified clean checkout may commit only its
own verified changes after validation and publication gates pass.
Locate a clean checkout on the existing PR head branch when recovering,
then reverify the head repository (including a fork if applicable), branch
name, and exact current head SHA. If the right checkout is dirty or no
verified clean checkout is available, preserve the changes and ask the user
to make it clean or identify the correct clean checkout. Do not stash,
discard, move, commit, or push those changes as recovery. Do not create a
replacement branch or push from a different branch or to a different ref.
Restart at Phase 4 with fresh PR state after recovery.

## Evidence routing

For every PR, policy, check, workflow, and feedback read in this lifecycle,
follow [repository-work's GitHub routing rule](../../../instructions/repository-work.instructions.md).
Use a required native route first; otherwise prefer exact MCP, then exact
native. A tool is exact only if it covers the bound host and target, required
fields, and complete pagination. Use `gh` only after complete MCP/native
discovery establishes no exact route, and name the gap. An error, denial,
or incomplete result from the selected route is evidence of a blocker, not
permission to switch routes. Stop if a required native route is unavailable
or unverified. Keep the same target and account across reads.

## Draft-only approval exception

Ready for review is not ready to merge. For an existing draft, evaluate this
exception before Phase 4's required-check wait, failure/fix handling, and
blocked merge-state exits, including for an explicit mark-ready request.
First retrieve Phase 4's complete policy and check evidence, then classify
checks before deciding whether to wait, fix, or stop.

Classify a required check as approval-only only when authoritative evidence
for its current eligible attempt on the governing SHA proves that its sole
unmet condition is a human review or approval. Inspect the check output/logs
and, as needed, the trusted workflow definition or producing service's policy.
Workflow definitions used as evidence must be pinned to the verified base SHA,
not taken from PR-controlled content. For a PR-modified workflow, require
independent corroboration from the base policy or producing service.
Record the check identity, producer, SHA, attempt, evidence source and unmet
approval. A check name, a generic failure, or a request to mark ready is not
proof. Mixed approval/CI failures, unavailable evidence, and unknown causes
remain blockers; do not infer approval-only status from them.
Pending, waiting, and terminal non-passing checks can qualify with that proof.
A missing context without a verifiable current eligible attempt does not.

Exclude only those verified approval-only checks from the draft check gate.
This gate requires all other required checks to pass under Phase 4's existing
evidence rules; excluded checks trigger neither the bounded wait nor a fix.
For a draft with merge state `BLOCKED`, disregard the draft status itself.
Enumerate unmet requirements from full classic protection, effective rules,
current review requirements, check results, and any applicable producing
service's policy. Require evidence that every other unmet merge requirement
is the specific human approval named by an excluded check's evidence.
An incomplete or unavailable enumeration, a separate required review, or any
other or unknown cause retains the existing blocker handling.
Recompute classification on every Phase 4 rerun and in every transition
snapshot; never carry it across a head/base change. Keep policy, check
results, classification evidence, and feedback in both transition snapshots;
any change invalidates the transition. Human-authored feedback still follows
`human-interaction-safeguard`; this exception never bypasses `HUMAN_STOP`.

Report each excluded check and its unmet approval as a remaining merge blocker.
Do not mark it passing, approve on a human's behalf, dismiss reviews, alter
repository rules, or use this exception for Phase 7. Transition authorization,
stable target/head/base evidence, feedback processing, and write safeguards
are still required. If authorized work continues after marking ready, restart
Phases 4–6 without this draft-only exception. Phase 7's merge gate is unchanged.

## Existing-draft transition snapshots

Use these snapshots only after the [draft decision flow](draft-review.md)
routes to an authorized mark-ready action.

Immediately before a permitted transition, take two consecutive complete
snapshots. In each, record opening PR state, title, head/base SHAs, base name,
merge state, and the complete reviewer-request set using the endpoint and
validation defined in Phase 5. Include `state`, `isDraft`, `title`,
`headRefOid`, `baseRefOid`, `baseRefName`, and `mergeStateStatus` in each
opening, closing, and final PR-state read.
Keep the target and account consistent across every read.

Retrieve policy/check evidence and all Phase 6 feedback surfaces, then repeat
both retrievals. Apply the [human hand-back gate](feedback.md#human-hand-back)
on every feedback read; do not handle feedback inside a snapshot.
Finish with fresh PR and reviewer-request reads after the last
feedback page. Retrieve and classify all feedback surfaces again after those
closing reads, then retrieve policy/check evidence once more. Finish with one
final PR-state and reviewer-request read after those final evidence reads.
Compare opening, closing, and final PR/reviewer values and all repeated
policy/check and feedback evidence within and across snapshots. Any mismatch
invalidates the transition; return to Phase 4 and the applicable feedback
handling. Require the PR to remain open and a draft, the head/base/base-name
tuple to match Phase 4, all required checks to pass except those verified under
the draft-only approval exception, the draft Copilot review outcome to be
recorded for that head/base/base-name tuple, the reviewer-request sets
to remain unchanged, and the feedback sets to match the fully processed set
with no new actionable finding, unresolved clarification, or required
permitted reply. If these conditions hold and the current title passes § Title
format, apply `acting-on-behalf`'s write preflight and existing-PR safety
checks. Mark that PR ready only when the transition is bound to the verified
tuple: the operation atomically enforces the accepted head SHA, base name, and
base SHA for the bound PR, or an independently enforced freeze prevents head
changes, base advancement, retargeting, and gate-evidence changes from the
final read through the write. A final read alone does not bind the write. If
neither guarantee can be verified, leave the PR as a draft, report that the
transition gates passed for the verified tuple only, and leave the transition
to the user. Use `gh pr ready` only when complete MCP/native discovery finds
no exact draft-to-ready operation for the bound PR; name the capability gap.
The tuple binding above still applies. Specify the exact PR number and
host-qualified repository. Do not repeat an uncertain write. After any
transition, reread the PR and verify it is open, non-draft, and on the
verified tuple; on any mismatch, report it and stop without further writes.

These are the draft-transition snapshots, not Phase 7's readiness snapshots.

## Phase 4 — Monitor CI

After task-branch sync, apply the draft-only approval exception for an existing draft before waiting, fixing a failed check, or taking a blocked-state exit.
It changes only the draft gate, not complete check collection or merge readiness.

Use one monitoring owner per repository/PR/head. When monitoring is delegated,
the designated owner handles CI and Copilot-review monitoring for that exact
head; the coordinator and worker must not start duplicate watches or waits. A
changed head invalidates prior results and requires one owner for the new head.

After every push, refresh the PR head and required-check policy. Inspect the
base branch's protection settings and all active rules that apply to it, even
when the PR already reports required checks. Read classic branch-protection
checks and effective rules for the base branch:

- `GET /repos/{owner}/{repo}/branches/{base}/protection/required_status_checks`
- `GET /repos/{owner}/{repo}/rules/branches/{base}` (all pages)

Keep the target and account consistent across policy, check, and feedback
evidence.

The effective rules endpoint includes applicable repository and organization
rulesets and excludes disabled or evaluate-only rules. Capture `baseRefName`
from the PR and percent-encode it as one path segment (for example,
`release/1.x` becomes `release%2F1.x`). Retrieve every effective-rules page.
Verify the base branch is readable at `GET /repos/{owner}/{repo}/branches/{base}`,
then read full classic protection at
`GET /repos/{owner}/{repo}/branches/{base}/protection`.

The required-status-checks subresource's 404 alone is ambiguous. A successful
full-protection response with an absent or null `required_status_checks` means
no classic required checks. A 404 from the full-protection endpoint means no
classic protection only when the base branch is readable and the active
credential is independently verified to have access to this repository and
the endpoint's required settings-read permission. Verify the credential type
and its scopes or permissions from authoritative permission details.
For a fine-grained or GitHub App token,
verify `Administration: read` and that the credential covers this repository;
for other credential types, verify the documented equivalent. Do not require
a human admin identity for an installation token. If repository access or the
required endpoint permission cannot be confirmed, treat the policy as unknown
and stop. Other API errors are blockers.

Build the required status-check set from classic protection and every
applicable ruleset. Also record the classic `required_status_checks.strict`
value and each ruleset's
`required_status_checks.parameters.strict_required_status_checks_policy`.
These determine whether a behind branch must be updated before merge. If an
applicable ruleset includes a rule with `type: "workflows"`, do not treat the
status-check set as complete or empty: this procedure does not evaluate those
separate workflow requirements. Stop and report that required-workflow
verification as unsupported rather than reporting readiness.

Capture the PR head and base, resolve the generated test-merge commit, verify
its parents, and retrieve check runs and commit statuses for both candidate
SHAs. The required data comes from these resources on the bound repository:

- `repos/{owner}/{repo}/git/ref/pull/{number}/merge` and
  `repos/{owner}/{repo}/commits/{merge-sha}` for the merge ref and parents.
- `repos/{owner}/{repo}/commits/{sha}/check-runs?filter=all` and
  `repos/{owner}/{repo}/commits/{sha}/status` for each candidate SHA.
- `repos/{owner}/{repo}/actions/runs?head_sha={selected-sha}` for the selected SHA's workflow runs.

Retrieve every page of checks, statuses, and workflow runs using
[Evidence routing](#evidence-routing). If that rule permits CLI fallback,
run each `gh api` read as its own call: `gh api --hostname <host> --method
GET [--paginate] <endpoint>`, with the endpoint exactly as listed above
(no leading `/`). Add no environment prefixes, variables, pipes, or other
commands. Within one
snapshot, a returned result, including an error, is that read's evidence; do
not repeat the read or use another path to overturn it. Scheduled polls,
tuple-drift refreshes, and further pages are new reads. A combined-status
response counts only when its top-level `sha` equals the queried SHA.

The merge commit must have exactly two parents. Parent 1 must equal the
captured base SHA; parent 2 must equal the captured head SHA. Select one
governing SHA before evaluating results. If
the verified test-merge commit has any status-check results, all required
contexts must pass on it; do not substitute a passing head result or combine
results across SHAs. Only when that commit has no status-check results may head
results govern. If the merge commit or its results cannot be verified, stop
and report the blocker.

When a required context is pinned to `app_id` or `integration_id`, the
check-run `app.id` must match. A same-named check from another producer does
not satisfy the requirement. A policy `app_id` or `integration_id` of `-1`,
or an omitted/unset producer restriction, allows any app; do not require a
literal ID match. A same-named legacy commit status cannot satisfy a policy-pinned requirement
unless its authoritative metadata proves that identity.

For check runs, request `filter=all` and compare attempts by check name and
producer across all suites. After excluding ineligible attempts, only the most
recent eligible attempt for the same name and producer supersedes an earlier
one; distinct check names or producers remain independent. For commit statuses,
use the latest status per context from the combined-status response; do not
retain superseded older records. If the latest eligible check run and latest
eligible commit status share a required context, both must pass.

For check runs whose `app.slug` is `github-actions`, match each run's
`check_suite.id` to `check_suite_id` in the paginated workflow-run results for
the selected SHA. Both the check run's `head_sha` and the matched workflow
run's `head_sha` must equal the selected SHA. Count an Actions workflow-job check
only when its event is eligible
for PR checks: `push`, `pull_request`, `pull_request_review`,
`pull_request_target`, `deployment`, or `deployment_status`; include
`dynamic` for GitHub-generated workflows such as CodeQL default setup; include
`merge_group` for merge-queue checks. `workflow_dispatch` is ineligible for
PR-required checks and must not supersede an eligible attempt. Do not
apply this event restriction to checks created by another GitHub App; match
those by the configured producer instead. If an Actions run
or its event cannot be verified, treat that result as unavailable, not passing.

If the required set is nonempty, wait up to 10 minutes for the selected SHA's
policy-derived contexts. Use `watch-ci` only if it can monitor that exact SHA
and report the required contexts with producer identity; otherwise, poll the
check-run, commit-status, and applicable workflow-run APIs for the selected SHA
every 30 seconds. Refresh the candidate results and reselect the governing SHA
during each poll. Do not
use a PR-wide check summary as the required-check gate because its results may
describe only the head. A timeout leaves CI pending: report it and stop without
claiming readiness. Do not watch without a time bound. If both
policy sources are verified and the set is empty, skip required-check waiting
and inspect all current results once. A recognized no-checks response does not
by itself mean either an empty policy or an API failure; authentication,
access, and other command errors remain blockers.

For check runs, only completed conclusions `success`, `neutral`, and `skipped`
pass;
`queued`, `in_progress`, `waiting`, `requested`, `pending`, and a missing
conclusion are pending; `failure`, `cancelled`, `timed_out`, `action_required`,
and `stale` do not pass. For commit statuses, only `success` passes, `pending`
remains pending, and `failure` or `error` fails. A missing required context
remains pending. Only a terminal required-check failure enters the
implementation/fix path; pending checks stay in the bounded wait.

**On required-check failure only:**
Optional check failures are reported separately and do not enter this fix path.
For a failed Actions job, inspect the failed job logs from its associated run.

For an external App check or legacy commit status, inspect its output/details
or target URL through the producing service. If the result cannot be inspected,
report the blocker and stop. Dispatch `implementer` only when the evidence
identifies an actionable repository defect; for an external service failure or
an unclear cause, report the blocker and stop without changing code. After a
permitted fix, re-run the affected gates, push the fix, and re-check the PR.
Use only check evidence as input to this path; do not use PR comments or review
feedback to select a required-check fix. The later feedback-routing pass still
applies the [human hand-back gate](feedback.md#human-hand-back) before any
feedback action.

Compare current results on the selected SHA with the complete policy-derived
required-check set. Optional check failures do not trigger implementation;
report them separately. Do not dispatch a fix solely because an optional check
failed. The allowed merge states include `mergeStateStatus=CLEAN` and
`UNSTABLE`. `UNSTABLE` is allowed when policy and required-check results are
verified and every required check passes, even if optional checks fail; report
optional failures separately. Phase 7's pre-merge eval check still applies
before reporting ready to merge or merging.
Accept `mergeStateStatus=BEHIND` only when every applicable strict/up-to-date
requirement is verified false; if any is true or unknown, do not report ready.
Other merge states do not pass the readiness gate.

### Blocked merge-state exits

| State | Bounded handling |
|---|---|
| `BLOCKED` | For an existing draft, first apply the draft-only approval exception; this permits only ready for review, never ready to merge. Otherwise, inspect the current PR state, review requirements, and required-check evidence once. If the sole unmet requirement is an already-requested Copilot review that Phase 5 can process, or, for a draft, a required Copilot review that the [draft decision flow](draft-review.md) may initially request, continue through the normal Phase 4 feedback-routing gate and Phase 5's bounded wait; do not report ready while the state remains blocked. For a human-only approval, another unmet requirement, or an unknown cause, report the blocker and stop. Never dismiss reviews, bypass rules, or treat a green CI rollup as sufficient. |
| `DIRTY` | GitHub reports merge conflicts between the PR head and base, not uncommitted local changes. Use task-branch sync for your own eligible branch: resolve conflicts confined to your task's changes, and stop on any you cannot confidently resolve there. If it persists after that sync, report the conflict and stop. Do not use local checkout recovery to bypass it. |
| `UNKNOWN`, missing, or unrecognized state | Take one fresh PR-state read and verify the head/base tuple is unchanged. If the state is still unknown, missing, or unrecognized, report unavailable merge-state evidence and stop. It never establishes readiness. |
| Any other non-eligible state | Report and stop if it remains after any permitted task-branch sync. |

These are terminal lifecycle exits until the user supplies any required
authorization or the underlying state changes. Never retry indefinitely,
automatically approve human-only blockers, or claim readiness from incomplete
merge-state evidence.

Take a fresh state snapshot before fixing feedback and after every push. These
are separate refresh points; a push invalidates earlier CI and review evidence.
Record the PR state (open, closed, or merged), draft state, head and base
SHAs, base name, review-thread state, CI rollup, and merge state.
Use the selected SHA for required checks; it is the revision that governs them.
Use the head SHA for review coverage. Do not report a clean state from stale
checks or review data.
After a head change, earlier CI and review coverage is stale; repeat the
relevant checks for the new head. The older review cannot count as new-head
coverage. Complete the Phase 5 wait for that head once; do not restart it just
because earlier reviews remain. Revalidate any earlier findings against the
current diff. For a CI-only wait, use `watch-ci` when available.

`statusCheckRollup` is supplemental only. The feedback-routing substep is
read-only and is not readiness evidence; it does not restrict the separate
required-check remediation path above. Record opening PR state, draft status,
head/base SHAs, and base name before policy/check retrieval. Phase 5 compares
its final PR read with these exact values; do not treat a later observed
revision as checked.
Retrieve and classify the complete feedback surfaces listed in Phase 6 using
`human-interaction-safeguard`; do not run Phase 7's repeated snapshot sequence
here. This feedback-routing pass never replies, resolves, or dispatches a
feedback fix. Apply the [human hand-back gate](feedback.md#human-hand-back).
If actionable feedback is found on an existing draft, route it
to Phase 6 now; after each permitted fix or push, restart Phase 4 and retrieve
and classify feedback again. For a non-draft PR, queue actionable feedback for
Phase 6 after Phase 5. Do not use this read as readiness evidence. Otherwise,
proceed to Phase 5 after this single read. Only Phase 7's two final snapshots
can establish readiness.

Missing required contexts are not an empty policy or a pass. If either policy
source or check results cannot be verified, do not report the PR ready.

## Phase 5 — Wait for Copilot code review

After required checks pass, or for a draft after its draft check gate passes,
retrieve and canonicalize the complete set of
requested reviewers from GitHub's all-reviewers endpoint,
`GET /repos/{owner}/{repo}/pulls/{number}/requested_reviewers`. Validate and
canonicalize the complete response with this filter:

```bash
set -e -o pipefail
jq -r 'def no_control:
    (test("[[:cntrl:]]") | not);
    def valid_node_id:
      (.node_id | type) == "string" and (.node_id | length) > 0
      and (.node_id | no_control)
      and ((.node_id | gsub("^\\s+|\\s+$"; "")) == .node_id);
    if type != "object" or (.users | type) != "array" or (.teams | type) != "array"
    then error("invalid requested reviewers response")
    else
      ([.users[] |
        if type == "object" and valid_node_id and (.type | type) == "string"
          and (.type | length) > 0 and (.type | no_control)
          and ((.type | gsub("^\\s+|\\s+$"; "")) == .type)
        then ["user", .type, .node_id] | @json
        else error("invalid requested user") end]
       + [.teams[] |
        if type == "object" and valid_node_id
          and (.type == "enterprise" or .type == "organization")
        then ["team", .type, .node_id] | @json
        else error("invalid requested team") end])
      | .[]
    end' \
  | LC_ALL=C sort -u
```

This endpoint returns all requested users and teams in one response; it has no
pagination parameters. If retrieval fails or either identity list is missing
or malformed, stop; never treat an unknown or partial set as empty.
Immediately before starting the review timer, reread and compare PR state,
draft status, head/base SHAs, and base name with the Phase 4 values for which
checks passed:

The PR must be open. If it is closed or merged, follow the existing
closed/merged handling. If any compared value differs, return to Phase 4 and
refresh policy, checks, and feedback before starting the review wait.
For a draft with matching evidence, steps 2 and 3 of the
[draft decision flow](draft-review.md) use these shared entry checks,
then decide on the request before starting the timer.

The 10-minute wait starts immediately before the first wait poll for a
completed review, after any draft request decision and attempt.
Those entry checks do not count toward the wait. If polling directly, poll every
30 seconds and stop after 10 minutes. Read all pages from
`GET /repos/{owner}/{repo}/pulls/{number}/reviews`; apply this filter to every
page before accepting any result:

```jq
def no_control: (test("[[:cntrl:]]") | not);
    def valid_review:
      type == "object"
      and (.id | type) == "number" and (.id | floor) == .id and .id > 0
      and has("commit_id")
      and (.commit_id == null
        or ((.commit_id | type) == "string"
          and (.commit_id | test("^[0-9a-fA-F]{40}([0-9a-fA-F]{24})?$"))))
      and (.state == "APPROVED" or .state == "CHANGES_REQUESTED"
        or .state == "COMMENTED" or .state == "DISMISSED" or .state == "PENDING")
      and has("user")
      and (if .user == null then true
        else (.user | type) == "object"
          and (.user.type | type) == "string" and (.user.type | length) > 0
          and (.user.type | no_control)
          and ((.user.type | gsub("^\\s+|\\s+$"; "")) == .user.type)
          and (.user.login | type) == "string" and (.user.login | length) > 0
          and (.user.login | no_control)
          and ((.user.login | gsub("^\\s+|\\s+$"; "")) == .user.login)
        end)
      and (if .performed_via_github_app == null then true
        else (.performed_via_github_app | type) == "object"
          and (.performed_via_github_app.id | type) == "number"
          and (.performed_via_github_app.id | floor) == .performed_via_github_app.id
          and .performed_via_github_app.id > 0
        end);
    if type != "array" then error("invalid reviews response")
    else [.[] |
      if valid_review then
        select(.user != null
          and (.user.type == "Bot" or .performed_via_github_app != null))
        | {id, commit_id, state, user, performed_via_github_app}
      else error("invalid review record")
      end]
    end
```

If a completed-review poll fails or pagination is incomplete, stop; do not
treat it as no review or count a timeout.
Immediately before accepting a candidate review or recording a timeout, reread
PR state, draft status, head/base SHAs, and base name. If any differs from the
Phase 5 entry values, return to Phase 4 and refresh policy, checks, and
feedback; do not accept the candidate or count a timeout for the stale head.

- Default to the 10-minute wait. Skip it only when repository guidance
  explicitly says Copilot review is disabled or the user explicitly asks to
  skip it; no visible request or review is not evidence that it is disabled.
- Count a review as Copilot coverage only when its login is exactly
  `copilot-pull-request-reviewer[bot]` and authoritative actor metadata
  establishes it as a Bot/App. GitHub documents this exact reviewer identity.
  A login prefix or bot status alone is insufficient. If the identity cannot
  be verified, do not count it as Copilot coverage.
- A reviewer can disappear from pending requests after starting a review.
  Do not treat that as completion of Phase 5. Continue checking submitted
  reviews for a current-head review until the full 10-minute wait expires or
  one appears.
- A pending request is not a completed review or proof of the reviewer's actor
  type.
- If the requested-reviewer query fails or either identity list is incomplete,
  stop. Never treat an unknown or partial set as empty.
- Count a Copilot review as current-head coverage only when its state is
  `APPROVED`, `COMMENTED`, or `CHANGES_REQUESTED` and its `commit_id` matches
  the recorded current head SHA. A null commit ID is valid response data but
  cannot prove current-head coverage. `PENDING`, `DISMISSED`, or an earlier
  commit does not count as a completed current-head review.
- Before leaving Phase 5, record its outcome as current-head review coverage
  (review ID, state, commit ID, and authoritative actor metadata), bounded
  timeout (start/end and successful final poll), explicit repository guidance
  to skip (source), or user-authorized skip (instruction).
- Do not feed findings from a stale review directly into `review-fix-loop`.
  Recheck them against the current diff through the Phase 6 safeguards first.
- For a bounded, read-only wait for a single Copilot review, use
  `wait-for-copilot-code-review` when available.
- Phase 5 is only a bounded review wait. Queue findings for Phase 6, which must
  retrieve the complete conversation and apply `human-interaction-safeguard`
  before any action, including its [human hand-back gate](feedback.md#human-hand-back).
- If no findings or timeout: proceed.
- If repo doesn't use Copilot review: skip and note.
  This must be established by explicit repository guidance; absence of a
  request or review is not sufficient.
