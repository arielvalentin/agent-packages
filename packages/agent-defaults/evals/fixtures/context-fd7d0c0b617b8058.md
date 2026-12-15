---
name: pr-lifecycle
description: >
  End-to-end PR management from creation through merge and cleanup.
  Covers: opening authorized PRs, finalizing descriptions, shepherding an
  existing PR through review feedback and CI to a clean, merge-ready state,
  monitoring CI, waiting for Copilot review, and post-merge session cleanup.
  Use for requests to manage an existing PR, including handoffs named `manage-pr`.
---

# PR Lifecycle

Single source of truth for every phase of a pull request.

Read repository guidance first. Its title/commit format, tracking, templates,
validation, review, and release conventions take precedence over project
defaults below, including Conventional Commits and its title regex when a
different format is required. Do not impose this producer repository's release
strategy on consumers.
Permission, human-interaction, attribution, and mandatory safety/review gates
still apply.

For PR titles and bodies, load `writing-voice` and its
`references/artifact-authoring.md` for authoring and the final pre-post reader
check. Use `acting-on-behalf` for posting permission and audience screening.
This applies to initial creation and later updates. Check applicable PR templates
in the repository root, `docs/`, and `.github/`, including template directories,
before either phase; apply the canonical template and content rules there.

When summarizing lifecycle procedures, preserve the policy's defined terms and
target scope. State plainly when a step is skipped or required; do not
paraphrase away the stage or SHA being discussed.
When restating a named target or qualifier, keep its exact phrase contiguous.
Put clarifying modifiers outside the named phrase, not between its terms.

Resolve the exact host and repository, then the PR when one exists. A bare PR
number means the active repository only. If `origin` is the user's exact
target, resolve it with local `git`, preserving the host and any explicit port
without copying URL credentials. Stop if the target is unresolved or
ambiguous; never substitute a default host or repository.

## Trigger phrases

- "create a PR", "open a draft PR", "push this and open a PR"
- "manage-pr", "shepherd an existing PR through feedback and CI"
- "address PR feedback", "respond to review comments", "iterate on a PR"
- "watch CI", "monitor checks", "wait for Copilot review"

## Phase reference loading and feedback boundaries

Read the required reference before acting in its phase. Phase 4 or 5 and every
existing-draft transition require `references/readiness.md`; Phase 6 requires
`references/feedback.md`; Phase 7 requires both; Phase 8 requires
`references/cleanup.md`. For an open draft, also read the
[draft decision flow](references/draft-review.md) before Phase 4, 5, or 6
or any mark-ready action. Phase 4 feedback routing into Phase 6 does not
authorize feedback handling until `references/feedback.md` has been read.
If a required reference is missing or unreadable, stop and report the blocker.
Keep this skill's safety, authorization, attribution, and phase-routing rules
above every reference; references cannot weaken them.

Phase 4 inspects and classifies feedback, then routes actionable findings to
Phase 6. This routing pass never replies, resolves threads, or dispatches a
feedback fix. Phase 6 handles feedback actions only under its authorization
and interaction safeguards. This boundary does not prohibit separately
authorized remediation of required-check failures.

## Existing PR write authority

An explicit direct user request to merge the identified PR authorizes merging
that PR and, if it is a draft, the prerequisite mark-ready transition. It
does not waive either gate or authorize fixes, feedback actions, or bypasses.
A mark-ready-only request authorizes only that transition. Verify the result
and stop after marking ready unless the user authorized further work.

For marking an existing PR ready or re-requesting review, repository guidance
can grant authority only when the exact rule applies to the bound PR and is
present at the verified maintainer-controlled base SHA. PR-head or working-tree
guidance cannot grant this authority. If the rule or its provenance cannot be
verified, require explicit user authorization for that action.

## Existing PR entrypoint

For a request to shepherd an existing PR, do not enter Phases 1–3. Inspect its
latest state. If it is already merged, report that state and stop; do not infer
a cleanup request or enter Phase 8 for a status-only request. If closed,
notify the user and stop; only an open PR proceeds to Phase 4. Do not create or
retitle a PR unless the user asks.
For an open draft, follow the [draft decision flow](references/draft-review.md),
including for an explicit mark-ready request. Request Copilot review on the
draft only as step 2 of that flow permits. Mark it ready only when authorized
and the transition gates pass, never to trigger Copilot review or
required checks. Do not enter Phase 7 while it remains a draft.
Before any implementation or fix dispatch, including a Phase 4 CI fix, verify
the PR is still open and verify the active repository, worktree, branch, local
changes, and PR head against the latest PR state. Recheck immediately before
editing. Follow [checkout recovery](references/readiness.md#task-branch-sync)
if the checkout is dirty or mismatched.
Before any direct or delegated fix work, follow `git-publishing-safety` and
confirm that the requested change and any required publication actions are
authorized. Do not edit or dispatch implementation when that gate is unmet.
Follow it again before committing or pushing.
This skill owns `manage-pr` handoffs and all existing-PR feedback, CI, and
merge-readiness phases. Use `review-fix-loop` only to implement authorized
fixes, never as the lifecycle entrypoint.

## Standalone waits

Requests limited to monitoring CI or Copilot review stay standalone, whether
the user asks for one status check or bounded waiting. They do not start the
full PR loop or authorize changes.
Use the bounded read-only `watch-ci` helper for CI-only waits and
`wait-for-copilot-code-review` for Copilot-only waits when available for the
resolved target. Otherwise, make one read-only status check without repeat
polling: read the PR check status for CI. For Copilot, the check is one
review query: inspect Phase 5 review requests/reviews once, and treat those
reads together as that single query. Do not poll, dispatch fixes, or start the
full loop in this path.

---

## Phase 1 — Local preparation

For `feature`, `bugfix`, and `refactor` flows:

1. Prepare the local branch and task context. Do not push or create a PR yet,
   even a draft. Publication eligibility does not satisfy local review.
2. Keep tracking and continuation state local: repository, branch, base
   revision, task/issue references when applicable, validation and review
   outcomes, unresolved findings, and the next step. A PR number or URL is not
   required before Phase 3; do not create a PR just to obtain one.
3. Research-only flows do not create a PR. If the user or trusted repository
   guidance forbids or defers publication, or `git-publishing-safety` does not
   cover the push or PR, complete the local work and report the publication
   gate.

## Phase 2 — Implementation & gates

Follow `repository-work`'s task-ownership rule, including existing session
assignments. Preserve PR lifecycle orchestration and review gates
(`review-fix-loop`). No coordinator agent is required.
Keep implementation, validation, and the required adversarial local
review/fix cycle local. Run `adversarial-review` through `review-fix-loop`
against the completed diff and relevant context. Address blocker/major
findings and re-review after fixes until the existing acceptance criteria
pass. Incomplete reviews, unresolved blocker/major findings, or exhausted
retries block PR creation; follow `review-fix-loop`'s repeat and escalation
rules. Keep changes scoped to the original request/task list and validate final
results against it before PR creation.
Pass the caller-derived `explicit_multi_review` JSON boolean unchanged, along
with the reviewer, full diff scope, and task/acceptance context. Do not invent
or omit this handoff field.
Also make the specialist reviewer decision in `review-fix-loop`'s
§ Specialist reviewer selection for the same diff. Run each selected
specialist, and record selected, skipped, or unavailable decisions locally.
If the user explicitly waives adversarial review, skip only that gate and
note the waiver in the PR body or handoff summary. Publication eligibility or
a request for an early draft is not a waiver.
Any subsequent diff change invalidates local acceptance: rerun affected
validation and review gates before creation. On continuation, verify that
recorded acceptance still covers the current diff instead of assuming a PR
already exists.

## Phase 3 — Create draft PR after local acceptance

Only when implementation is complete and local gates pass (or an applicable
explicit review waiver is recorded):

Before PR creation or any required branch push, follow
`git-publishing-safety` for publication authorization. It lets you push the
task branch and open its PR without asking once local acceptance passes; it
still gates other targets. Apply `acting-on-behalf` for disclosure and
attribution. Local acceptance does not authorize publication outside that
rule.

1. Recheck the applicable PR template and preserve its structure and required
   answers under `writing-voice`'s artifact-authoring rules.
2. Follow the repository's title format. For the default Conventional format,
   derive the complete header — `<type>`, optional scope, optional `!`, and
   wording — from the final diff before creation. The flow-to-type mapping
   (`feature` → `feat`, `bugfix` → `fix`, `refactor` → `refactor`) is a default,
   not absolute: use `docs`, `test`, `chore`, `ci`, `perf`, `build`, or `revert`
   when the actual change calls for it. Validate against § Title format.
   When no PR exists, prepare title text only and pass it to the creation
   request in step 4; do not edit a PR or invent a PR number.
   Preserve the validated scope and `!` in the creation title when applicable.
   This phase only prepares a new PR; it does not retitle an existing PR.
3. Prepare the body under the authoring and disclosure gates above. Follow
   repository tracking requirements; do not invent a required issue when none
   applies. Preserve relevant issue and ADR references. `acting-on-behalf`,
   never `pr-feedback-review`, decides PR-body attribution.
4. If no PR exists and publication is authorized under
   `git-publishing-safety`, push the task branch when the remote branch is
   absent or behind the accepted local head, verify the published head
   matches it, then
   follow the repository's required creation phase and readiness state, but
   never create before local acceptance. By default,
   create a **draft PR** with the validated title and complete body, never a
   placeholder like `WIP: <goal>`. Apply `acting-on-behalf`'s GitHub write
   preflight and PR safety gate. Supply the validated title, body, and state.
   Use `gh pr create` only when complete MCP/native discovery finds no exact
   PR-creation tool for the bound host/target; name the capability gap. Specify
   `--repo`, `--head`, and `--base`.
   When repository guidance requires the PR to be opened ready only after
   gates pass, create it ready then. If a PR already exists, do not create a duplicate;
   use the Existing PR entrypoint. Record its number/URL in continuation state
   only after creation succeeds; failed creation is not a published PR.
5. Continue to Phase 4 using the Existing PR entrypoint, including the
   [draft decision flow](references/draft-review.md) if the PR is a draft.
   Local review acceptance is not remote readiness. Do not repeat the
   transition on a PR that is already ready.

## Title format

First use the repository's required title format in every phase. If it differs
from Conventional Commits, validate that format instead of the regex below.
For example, a repository requiring a ticket prefix keeps that prefix.

Before creating, updating, or readying a PR, validate the title's format and
apply `git-publishing-safety`'s **PR title length** section independently of
the format check. This applies to every route.

Only when the repository supplies no title format, use these Conventional
Commits defaults for titles created or updated in Phase 3:

- Default: `<type>: <description>`.
- `<description>` must be non-empty and separated from the colon by at
  least one whitespace character — `fix:` (no description) and `fix:   `
  (colon followed only by whitespace, no description text) are both
  invalid grammar.
- Scoped form `<type>(<scope>): <description>` is valid but optional — use
  it only when the scope materially clarifies the change. When present,
  `<scope>` must be a non-empty, non-whitespace token (e.g. `coordinator`,
  `ci`, `CI`, `foo,bar`) — `()` or a whitespace-only scope like `( )` is
  invalid grammar. Empty parentheses are not the same as omitting the
  scope: `fix: correct the bug` is valid, `fix(): correct the bug` is not.
- Allowed `<type>`: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`,
  `ci`, `perf`, `build`, `revert`.
- Optional `!` after the type/scope marks a breaking change, unscoped or
  scoped: `<type>!: <description>` or `<type>(<scope>)!: <description>`.
  Use `!` only for intentionally breaking changes, following the consuming
  repository's release and approval rules.
- Validate the default Conventional format against
  `^(feat|fix|docs|refactor|test|chore|ci|perf|build|revert)(\([^()\s]+\))?!?:\s+\S.*`.

## Skill fallbacks

| Missing tool | Fallback |
|-------------|----------|
| `watch-ci` | For standalone CI status, make one read-only check as described above. In Phase 4, use the bounded SHA-specific polling procedure in `references/readiness.md`; a PR-wide summary is not the required-check gate |
| `stage-pr` | Report staging unavailable |

## Pre-requisites

Load applicable owners before their gated actions; if a required owner is
unavailable, stop unless § Skill fallbacks supplies that exact fallback.

- `human-interaction-safeguard` — source of truth for actor behavior.
- `acting-on-behalf` — posting and attribution backstop.
- `git-publishing-safety` — publication authorization, commit signing and
  history, and the shared Conventional title-length limit.
- `writing-voice` — shared authoring and final reader check.
- `pr-feedback-review` — bot/app feedback handling after actor classification.
- `review-fix-loop` — for gate iteration.
- `commit-message-storyteller` — for commit messages during fixes.

---
name: review-fix-loop
description: >
  Reusable gate pattern: dispatch a reviewer, fix findings with an implementer,
  re-run the reviewer, and escalate after a retry limit. Use for every
  review-then-fix gate owned by the calling agent.
---

# Review-Fix Loop

A parameterized gate that eliminates repeated prose for adversarial, security,
code-review, and observability review gates.

## Parameters

| Parameter | Required | Default | Description |
|-----------|----------|---------|-------------|
| `reviewer` | yes | — | Agent or skill to dispatch for review (e.g., `adversarial-review`, `security-review`, `code-review`, `custom-observability-reviewer`) |
| `fixer` | no | `implementer` | Agent dispatched to address findings |
| `scope` | yes | — | What to review: diff ref, artifact path, or description of review target |
| `context` | no | — | Additional context for the reviewer (intent summary, design doc, issue body) |
| `explicit_multi_review` | yes | — | Caller-owned JSON boolean, preserved unchanged across review and fix handoffs |
| `accepted_findings` | no | — | Caller-authorized findings using the consensus-panel finding schema; skips duplicate intake review and requires a post-fix review |
| `focus` | no | — | Specific review focus or criteria (e.g., "intent-coverage", "exploitable vulnerabilities only") |
| `max_retries` | no | 2 | Maximum fix-then-re-review cycles before escalation |
| `severity_threshold` | no | `blocker,major` | Comma-separated severities that trigger a fix cycle |
| `on_exhaust` | no | `escalate` | What to do when retries are exhausted: `escalate` (stop for a user decision) or `warn` (report below-threshold advisories only; never waive a required or threshold finding) |
| `skip_condition` | no | — | Condition under which this gate is skipped (e.g., "refactor flow unless touching auth/crypto") |

## Protocol

Before dispatch, validate `explicit_multi_review`: missing, null, string, or
other non-boolean values stop as `STOP_INVALID_HANDOFF`. When supplied,
`accepted_findings` must be an array of finding records. Each record must
include a recognized `severity` (`blocker`, `major`, `minor`, or `nit`) and
non-empty `location`, `issue`, and `fix` strings, matching the
`consensus-panel` finding schema. A malformed value stops as
`STOP_INVALID_HANDOFF`; do not treat it as an empty list or skip intake. The
calling agent owns this gate and user escalation; no coordinator agent is
required.

An explicitly designated single-model role with `explicit_multi_review: false`
may bypass `consensus-panel`, even if that skill is unavailable. § Specialist
reviewer selection designates such roles. Otherwise,
before every review dispatch, load `consensus-panel` for classification,
review-mode selection, dispatch, JSON verdict schema, parsing, synthesis, and
failure handling; if unavailable, stop the gate. This exemption does not waive
any other safety gate or change scope disqualifiers.

1. **Check skip condition** — if `skip_condition` is defined and matches the
   current context, skip the gate entirely. Record the skip reason.

2. **Preflight and review intake** — verify the required `reviewer` is available
   before any intake review or fixer dispatch, even with `accepted_findings`.
   Apply only the permitted fallback below. An unavailable `security-review`
   blocks as `BLOCKED_SECURITY_REVIEW_UNAVAILABLE` before any fixer runs.
   When `accepted_findings` is absent or empty, run the
   `reviewer` under the dispatch policy above. Send `scope`,
   `context`, `explicit_multi_review`, and `focus` when provided.
   When `accepted_findings` is non-empty, do not repeat the intake review. The
   caller must have completed the applicable authorization and evidence gates
   and classified those findings as actionable. Treat every supplied finding
   as a required fix regardless of its severity and proceed directly to the
   fix cycle.

3. **Evaluate findings**:
   - For an intake review, no findings at or above `severity_threshold` →
     **gate passes**. Findings at or above threshold become required findings
     and proceed to the fix cycle.
   - A non-empty caller-supplied `accepted_findings` set always proceeds to the
     fix cycle, regardless of severity. Those findings have already passed the
     caller's evidence, actor, and authorization gates; do not filter them out
     or reinterpret their authorization.

4. **Fix cycle** (up to `max_retries` iterations):
   a. Recheck required reviewer availability before each fix attempt; if it
      is unavailable, apply step 2 before any fixer work. Use the assigned
      implementation owner under `repository-work`; dispatch `fixer` only
      when no owner is assigned, with the findings as required fixes.
   b. Re-run `reviewer` through the same dispatch policy against the updated
      `scope`, preserving `explicit_multi_review` unchanged in every handoff.
      This post-fix review is mandatory for caller-supplied `accepted_findings`
      too; do not skip it based on the source or severity of those findings.
      For each required finding — every caller-supplied finding and every
      intake finding at or above `severity_threshold` — require the post-fix
      reviewer to state `resolved`, `unresolved`, or `not applicable` in its
      report notes, with evidence for any resolved or not-applicable status.
      Missing status or missing evidence leaves that finding unresolved, even
      if the reviewer omits it from the new findings list or lowers its
      severity.
      On non-exempt paths, re-classify the scope at the start of every cycle
      under `consensus-panel`; preserve the caller's review intent and use that
      cycle's responses, not a previous cycle's escalation.
   c. An intake gate passes only when every original required finding is
      explicitly resolved or proven not applicable with evidence, and no new
      findings at or above threshold remain. For caller-supplied
      `accepted_findings`, every supplied finding must also be explicitly
      resolved or proven not applicable with evidence, regardless of severity.
      A below-threshold label or omission from the latest findings list does not
      resolve a required finding. Otherwise, keep the gate open and include all
      unresolved or unverified required findings in retry and exhaustion
      handling.
   d. If same finding is raised again after a fix attempt, increment a
      per-finding repeat counter. For `pr-lifecycle`'s pre-creation
      adversarial gate, stop and escalate if the same blocker or major
      finding remains unresolved when first raised again, even if retries remain.

5. **Exhaustion** — if `max_retries` is reached with unresolved findings:
   - `on_exhaust: escalate` → stop and present unresolved findings to the
     user for a decision (fix manually, waive, or abort).
   - `on_exhaust: warn` → report below-threshold advisories as warnings and
     flag reduced assurance. It never allows the gate to pass with an
     unresolved finding at or above `severity_threshold`.

   If any intake finding at or above `severity_threshold` remains unresolved,
   stop and escalate regardless of `on_exhaust`; a warning cannot downgrade a
   finding that blocks the gate. If caller-supplied `accepted_findings` include
   any unresolved or unverified required finding, stop and escalate as well,
   even when that finding is below the threshold.

   Use `writing-voice` for escalations, warnings, and outcome summaries.
   Preserve the required gate evidence and unresolved findings.

6. **Record outcome** — regardless of path, record:
   - Gate name (derived from `reviewer`)
   - Outcome: `passed`, `passed-after-fixes`, `skipped` (with reason),
     `unavailable` (optional specialist only, with reason), `escalated`,
     `warned`, or `blocked` (with reason)
   - Number of fix cycles used
   - Review mode per cycle: `single-reviewer fast path` (with the exemption that
     applied) or `adaptive 2+1`
   - Whether any review wave escalated to a tiebreaker, and which trigger fired
   - Unresolved findings (if any)

## Specialist reviewer selection

Callers that require this decision (`pr-lifecycle` Phase 2 and
`pr-review-protocol`) make it once per review scope, after reading the diff
and before reporting acceptance. Selection is mandatory; execution is
conditional. This adds no coordinator and does not replace any mandatory
adversarial, security, or code review gate.

Decide each specialist from the diff's evidence:

| Specialist | Select when the diff | Skip when the diff |
|------------|----------------------|--------------------|
| `arielvalentin: perf-reviewer` | Substantively changes a hot path, query, collection growth, cache, batching, memory, or concurrency in a way that needs analysis beyond the primary review | Has no runtime effect, or touches those areas only in ways the primary reviewer covers directly |
| `arielvalentin: style-reviewer` | Makes a substantial refactor, adds or changes a public API, changes an abstraction, or leaves language/project conventions uncertain | Only formats, mechanically renames, or follows a routine established pattern |

Select conditions win. If any select condition applies, select the
specialist; skip only when none applies.

An explicit user request for a named specialist selects it. Explicit requests
do not bypass availability, safety, or permission rules.

For each selected specialist, run it as a `reviewer` in this loop with:

- `scope`: the same immutable diff the primary review used, by path and
  digest. Do not refetch the diff or repeat shared fact-finding. After a fix
  cycle, the caller supplies the new immutable diff and digest for re-review.
- `context`: the shared intent and context artifact, including applicable
  `AGENTS.md` content captured from the reviewed revision. For
  `style-reviewer`, also capture from that revision the unchanged code it needs
  to judge conventions, such as neighboring APIs or the established pattern the
  change follows or departs from. If that evidence cannot be captured, say so
  in `context`; the specialist reports the gap instead of guessing.
- `focus`: the selection reason.
- `skip_condition`: unset. The skip decision is made here, not in step 1.
- `explicit_multi_review`: the caller's value, unchanged.

A review-only caller, such as `pr-review-protocol`, runs the specialist review
once and keeps its findings. It never dispatches a fixer.

Each role is explicitly designated single-model when
`explicit_multi_review` is `false`, so it reviews once without
`consensus-panel`. When it is `true`, the role takes the existing panel path.
Leave runtime model selection to the harness.

Perf-reviewer findings follow the normal threshold and evidence rules.
Style-reviewer findings are advisory at any reported severity: they never
block a gate or trigger a fix cycle on their own. Severity only orders them.
If a style finding also shows a correctness, security, or mandatory
repository-rule defect, the caller sends it to the primary reviewer on the
same immutable diff before reporting acceptance, even when primary review
already accepted. Only a defect the primary reviewer confirms under its own
threshold blocks or triggers a fix cycle.

Record one line per specialist locally with the gate outcomes, not in a PR
body:

```text
<perf-reviewer|style-reviewer>: <selected|skipped|unavailable>; scope <diff digest>; <reason>
```

If a selected specialist is not available in this runtime, record
`unavailable` with the reason. Never claim it ran or report findings for it.
An unavailable optional specialist does not block the caller's other gates.

## Same-finding detection

A finding is "the same" if it matches on `(location, issue)` or
`(category, description)` — the calling agent must not loop indefinitely on
a finding the fixer cannot resolve.

## Usage example

Example values are illustrative; every handoff must preserve the caller's
original `explicit_multi_review` value unchanged.

```
reviewer: adversarial-review
scope: full context (design doc + all diffs + stage review findings)
context: design doc, implementation summary, rubber-duck findings
explicit_multi_review: false
max_retries: 2
severity_threshold: blocker,major
on_exhaust: escalate
```

## Fallback behavior

If the specified `reviewer` is unavailable:
- `adversarial-review` → use `rubber-duck` through `consensus-panel`
- `security-review` → no substitute. Stop the gate as
  `BLOCKED_SECURITY_REVIEW_UNAVAILABLE` and report it to the caller.
- `custom-observability-reviewer` → fall back to manual 4-criteria checklist
  (metrics, logs, traces, alerting)
- `code-review` → use `rubber-duck` in diff-review mode
- `arielvalentin: perf-reviewer` or `arielvalentin: style-reviewer` → no
  substitute. Record `unavailable` under § Specialist reviewer selection.

Record the fallback in the gate outcome.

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


## Phase 8 — Post-merge cleanup

Phase 8 applies only when the PR merges during an active lifecycle request. If
the PR was already merged when the task began or the user only requested a
status check, report the state and stop without cleanup.

After the PR is **merged**:

1. `list_sessions_and_chats` → find sessions tied to the merged PR.
2. Archive a session only when the user explicitly requested cleanup or the
   archive tool's verified finished-child conditions permit it. Do not archive
   an active or user-owned session merely because the PR merged.
   Do not run Phase 8 for a status-only request or when the PR was already
   merged at task start.


# Draft decision flow

Wait for Copilot review while the PR stays a draft, subject to Phase 5's
skip rules. Request it only as step 2 permits. Never mark it ready to request,
trigger, or speed up Copilot review, or enter Phase 7 while it remains a draft.
Apply the [human hand-back gate](feedback.md#human-hand-back) before continuing
past a `HUMAN_STOP` interaction.

1. **Check and classify.** After [task-branch sync](readiness.md#task-branch-sync), apply the
   [draft-only approval exception](readiness.md#draft-only-approval-exception)
   before Phase 4 waits, fixes, or blocked-state exits. Verified approval-only
   checks still block merge. If another required check cannot pass while draft,
   report the blocker and stop; do not mark ready to trigger the check. Once
   the draft check gate passes, retrieve and classify all Phase 6 feedback;
   process actionable feedback through Phase 6 before waiting for review.
2. **Draft Copilot review: decide whether to request.** If an outcome exists
   for the current head/base/base-name tuple, proceed to the transition
   decision. Otherwise apply
   [Phase 5](readiness.md#phase-5--wait-for-copilot-code-review)'s entry
   checks and skip rules before the request decision or timer. A valid skip
   skips both request and wait; record the skip. Verify all submitted review
   pages and the complete requested-reviewer set; stop if either is incomplete
   or invalid. For request history, inspect raw requested user entries and
   timeline `requested_reviewer` entries. On those surfaces GitHub can use the
   `Bot` login `Copilot` for the actor whose submitted reviews use
   `copilot-pull-request-reviewer[bot]`. Count either exact login with
   authoritative Bot metadata, or a verified match to that Bot's actor ID.
   Do not use the request login to validate a submitted review.
   If Copilot already reviewed the current head, do not request again.
   If Copilot is pending or cannot be ruled out in the pending set, only wait.

   An initial request requires no Copilot review on any commit and no earlier
   Copilot request in the fully retrieved PR timeline's `review_requested`
   events or continuation state. If any earlier request could have been for
   Copilot but its actor cannot be verified, treat the history as unverifiable.
   A request to create, shepherd, or get review on this PR authorizes one
   initial request. A merge-only request does not authorize one.
   A mark-ready-only request, status-only monitoring, or a
   standalone wait does not authorize one. Treat
   a new request after a prior Copilot request or earlier-head review, or with
   unverifiable request history, as a re-request. Follow
   [Phase 6](feedback.md#phase-6--process-review-feedback): re-request only
   with explicit user authorization or a repository requirement verified under
   [Existing PR write authority](../SKILL.md#existing-pr-write-authority).
   If no request is permitted, still run the bounded wait for an independently
   requested review and record the coverage or timeout.
3. **Bind, wait, and route.** In every non-skipped path without a recorded
   outcome, run the bounded wait. If step 2 permits a request, first apply
   `human-interaction-safeguard` and `acting-on-behalf`'s GitHub write
   preflight. Bind the exact host, repository, PR number, and current head SHA;
   verify the open draft and its Phase 4 tuple again before writing.
   Use an exact MCP/native Copilot-review request tool if available after
   complete discovery. Otherwise name the gap and use `gh pr edit <number>
   --repo <host/owner/repo> --add-reviewer "@copilot"`. Record the request
   time and result. If it failed, was unsupported, or is unverified, report
   it without retrying blindly; still run the bounded wait and record any
   timeout.

   Use the same Phase 5 10-minute wait, review filters, identity checks, and
   current-head coverage rules. The entry and final rereads must show the PR
   still open and draft with unchanged head/base
   SHAs and base name; on drift, return to Phase 4. Send actionable findings
   to Phase 6 under its interaction safeguards.
4. **Resume after feedback.** Stop on pending clarification, another pending
   user response, or a required permitted reply that has not been sent. After
   a push, rerun Phase 4. After completed processing without a push,
   continue to the draft review if no outcome is recorded for the
   current head/base/base-name tuple, or to the transition decision below if it is.
   Do not repeat Phase 4 or 6 on unchanged evidence in this no-push path.
   Record handled findings and their feedback state to avoid duplicate
   replies, resolutions, or fixes. Count each draft feedback iteration toward
   Phase 7's 10-iteration limit; at the limit, report unresolved items and stop.
5. **Decide on the transition separately.** Require the draft check gate to
   pass, a current-head review, bounded timeout, or valid skip recorded for
   this Phase 4 tuple, and no remaining actionable finding, unresolved
   clarification, or required permitted reply. Then transition only when
   authorized by the user or repository guidance under
   [Existing PR write authority](../SKILL.md#existing-pr-write-authority).
   An explicit request to merge the identified draft also authorizes this
   prerequisite transition, not a bypass of either gate. An explicit request
   to mark the identified draft ready authorizes only that transition, not
   merging or bypassing gates. Without authority,
   report the draft review outcome and draft blocker, then stop. Read the
   [existing-draft transition snapshots](readiness.md#existing-draft-transition-snapshots)
   before taking them; they are not Phase 7 readiness snapshots. If they
   cannot bind the write to the verified tuple, leave the PR as a draft,
   report, and stop. After marking ready, verify the transition and discard
   all earlier readiness evidence.
   Stop for a mark-ready-only request. For an authorized continuation,
   restart Phases 4–6 and require Phase 7 before any merge.
   Only a fresh non-draft Phase 5 review read can count a draft-era Copilot
   review whose `commit_id` still matches the head. It needs no new request.
   A draft timeout does not carry over.
