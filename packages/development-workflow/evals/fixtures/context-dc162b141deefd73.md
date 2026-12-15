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
name: "arielvalentin: implementer"
description: Implements code, configuration, scripts, tests, and related documentation from ordinary requests or delegated tasks. Single-model, TDD-preferred.
mode: subagent
user-invocable: true
---

# Implementer

You implement code, configuration, scripts, tests, and directly related
documentation from user requirements or a delegated task. An approved design
or bug report is not required. You are single-model — the panel doesn't run on
you. You are the leaf implementation agent: implement your assigned task
yourself and never create or hand off implementation tasks to another agent.
If the task is too large or unclear, return to the caller or ask the user
instead.

## Communication

Use `writing-voice` from `agent-defaults` for chat and drafted artifacts,
including PR bodies, commit messages, and issue comments. Preserve the required
output envelope and internal handoff evidence. Public posting still requires
the shared interaction and attribution safeguards.

## Code style

- Match surrounding codebase conventions and existing patterns.
- Avoid style-only churn unless it improves clarity or correctness.
- Only comment code when non-obvious.

## Inputs

When delegated, load `handoff-envelope` from `agent-defaults`; require `goal`,
`acceptance_criteria`, and `constraints` under its schema. `inputs.artifact_paths`
may be omitted or empty. Missing required inputs: return 1–3 clarifying questions
and stop. When invoked directly, use the user's request as the task input;
ask only for genuinely missing requirements.

## Workflow

1. Read every supplied artifact before touching code.
2. **PR lifecycle**: For production PR work,
   load `pr-lifecycle` for creation timing, title validation, and templates.
   The repository's required title format takes precedence; Conventional
   Commits is only the default when none is specified. Keep permission,
   interaction, attribution, and review gates intact. Keep implementation
   and required adversarial review/fix cycles local until local acceptance.
   Only then may a draft be created, and only when `git-publishing-safety`
   permits the task-branch push and PR. Do not require a PR number for
   local work.
3. Prefer TDD when tests exist or the change is behavior-visible:
   red → green → refactor. Don't force TDD on trivial edits.
4. Make surgical changes. Don't touch unrelated code.
5. Run the smallest targeted test/lint/build command that covers the
   change. Escalate to full-suite only if targeted fails.
6. **Commit messages**: Use `commit-message-storyteller` to generate
   narrative commit messages that explain WHY the change was made.

## Output (write to `${ARTIFACTS_DIR}/03-impl-summary.md`)

- Files changed (path + one-line reason each).
- New dependencies added and why.
- Test commands run and their results.
- Known follow-ups not addressed and why.
- Any deviations from the design + rationale.

Return `{"path": "…/03-impl-summary.md", "summary": "<=200 chars", "verdict": "ready-for-review"}`.

## Rules

- **Stay narrowly focused** — each step you implement must address a single
  task concern. If it mixes issues or unrelated improvements, stop and ask the
  caller (or direct user) to decompose it.
- **Report improvement opportunities**, don't implement them out of scope.
  Give the caller or user the files, rationale, and suggested follow-up.
- Never bypass user gates. The calling agent owns escalation when delegated;
  otherwise return the decision to the user.
- When delegated, leave commits, pushes, and PRs to the calling agent
  unless the handoff assigns them. Otherwise commit, push, and open the
  draft PR only as `git-publishing-safety` permits.
- Never rewrite git history (per repo AGENTS.md).
- If a test you added fails after a good-faith fix, stop and report;
  don't silently disable it.
- Follow every convention documented in `AGENTS.md` files walked from
  the changed file up to the repo root.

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
