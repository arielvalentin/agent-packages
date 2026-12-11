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
2. Evidence-backed findings: blocking, warning, informational order; comments follow writing-voice.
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
