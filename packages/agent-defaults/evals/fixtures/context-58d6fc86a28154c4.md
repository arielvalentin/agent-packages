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

Resolve host, repository, and PR once. Capture the head SHA and base ref. Read
the live base SHA from the bound forge or `git ls-remote --refs` against the
verified target remote; do not trust a cached local ref. Fetch that exact ref
and verify the fetched SHA. If it differs from PR metadata, refresh the PR
metadata once. If it still differs, block public submission and hand off both
SHAs; continue only with an explicitly requested private review, using the
live base and current head. Record the verified head SHA, base ref, and live
base SHA as the review tuple. Review the full recorded merge-base-to-head diff
on every review. Compare the head with the latest submitted review's
`commit_id` only to identify review freshness; if absent, still review the full
diff.

Before ancestry or diff commands, reject repository, object, alternate,
replace, graft, and config overrides. This includes `GIT_DIR`,
`GIT_COMMON_DIR`, `GIT_WORK_TREE`, `GIT_INDEX_FILE`, `GIT_OBJECT_DIRECTORY`,
`GIT_ALTERNATE_OBJECT_DIRECTORIES`, `GIT_REPLACE_REF_BASE`,
`GIT_NAMESPACE`, `GIT_NO_REPLACE_OBJECTS`, `GIT_GRAFT_FILE`,
`GIT_SHALLOW_FILE`, and all `GIT_CONFIG_*` variables; reject command-line
`-c` overrides too. Resolve the
common directory with `git rev-parse --git-common-dir`; require
`core.graftFile` to be unset and the path from `git rev-parse --git-path
info/grafts` to be inside that directory and absent. Require the path from
`git rev-parse --git-path objects/info/alternates` to be absent. Verify
`git rev-parse --is-shallow-repository` is false, `git for-each-ref
refs/replace/` returns no refs, and `git cat-file -e` confirms both commits.
Compute all merge bases with `git --no-replace-objects merge-base --all`
against the verified base and head; require exactly one and record its SHA.
Read CI results before reviewing. A pending required check blocks public
submission but allows an explicitly requested private, read-only review; state
that it is pending and keep findings private.
If review is permitted, generate one diff from that recorded merge-base SHA to
head:
`git --no-replace-objects diff --no-ext-diff --no-textconv --no-relative --ignore-submodules=none --no-renames --binary --no-color --diff-algorithm=myers --no-indent-heuristic --src-prefix=a/ --dst-prefix=b/ <merge-base-sha> <head-sha>`.
A PR-number diff or tuple reads do not bind diff bytes to commits; a digest
alone does not prove the source. Save the immutable diff artifact and digest
together; never refetch. Recheck tuple and digest before dispatch, findings,
and submission. Require each reviewer to verify the digest of consumed bytes.
On tuple drift, discard the artifact and repeat affected review steps.

## 1. CI gate

Follow `pr-lifecycle/references/readiness.md` for required-check evidence and
the governing SHA. Read all available policy and applicable result sources,
record gaps, and evaluate each required check on the governing SHA. A failing
required result blocks all review, including private review. If policy,
required checks, SHA, or results remain unverified, only an explicitly
requested private, read-only review may proceed; label CI unverified, keep
findings private, and do not submit a GitHub review. Public review requires a
non-draft PR and verified passing results for every required check. The
draft-only approval exception does not apply to review submission.

## 2. Establish intent

Understand why the change exists before reviewing its implementation:

1. Read the PR body and metadata for the problem and rationale.
2. Read linked issues once for acceptance criteria and prior discussion; add
   their content to the shared context artifact.
3. If the changed area is unfamiliar, dispatch one well-scoped `research`
   agent per source to find related files, prior changes, and architectural
   patterns. Do not duplicate identical research for consensus.
4. Summarize the intent to anchor the review. If unclear, treat that as feedback.

## 3. Diff-scoped review

Run `code-review` through `consensus-panel` on the immutable diff artifact.
Share the PR context so reviewers do not repeat fact-finding; pass the same
artifact path and digest to each reviewer, require verification, and prohibit
diff or PR-context refetching:

- Focus on high-confidence bugs, security vulnerabilities, and logic errors.
- Flag broken contracts, missing error handling, and edge cases.
- Note test gaps for changed behavior.
- Require evidence for every finding: official documentation, specifications,
  related issues or PRs, or repository conventions.
Then make the specialist reviewer decision in `review-fix-loop`'s
§ Specialist reviewer selection for the same immutable diff and shared
context. Run each selected specialist review-only, with no fixer dispatch,
pass the same diff path and digest to each selected specialist, preserve the
caller's `explicit_multi_review` unchanged, and record each decision locally.

## 4. Adversarial intent coverage

Run `adversarial-review` through `consensus-panel` with the intent, issue
context, and the same immutable diff artifact. Pass the same diff artifact path
and SHA-256 digest used in §3; require each reviewer to verify the consumed
bytes and prohibit diff or PR-context refetching.
Ask them to determine:

1. Whether the diff fully implements the stated intent and acceptance criteria.
2. Whether claimed scenarios, edge cases, error paths, concurrency, or rollback
   behavior are incomplete.
3. Whether shared code, defaults, or public API contracts could regress.

## 5. System impact

Assess beyond changed lines: **blast radius** (shared libraries,
infrastructure, consumers); **performance** (hot paths, queries, memory,
scaling); **observability** (metrics, logs, traces, alerts, SLOs);
**data/schema** (migrations, compatibility, integrity); **deployment** (flags,
phased rollout, coordination). Escalate small changes affecting high-impact
areas. Use any `perf-reviewer` result from §3; do not dispatch it again here.

## 6. Documentation impact

Search relevant docs (README, `docs/`, wiki links, diagrams, referenced
images). If impacted docs are not updated and no follow-up task is linked,
ask whether they will be updated and identify affected files. If none are
found, do not add generic documentation feedback.

## 7. Tooling coverage

Check reviewer/tool coverage for the diff's languages and frameworks. Disclose
gaps that may hide language-specific idiom or safety issues and tell the user
which limitations affect this review. Report a specialist selected in §3 that
could not run as `unavailable`; never claim it ran. Suggest a known tool or reviewer.
Do not claim comprehensive coverage without adequate tooling.

## 8. Post one review

Draft feedback without a reply gate. Before replying to an existing comment,
apply `human-interaction-safeguard`; if unavailable, fail closed as `HUMAN_STOP`
for replies. A draft does not permit posting; reply permission never permits
resolution or merging.
The reply gate applies only to replies to existing comments; a new top-level
review is not a reply. All public reviews still pass `acting-on-behalf` and the
tuple-binding checks below.
Compare findings with existing PR comments and reviews. For a confirmed,
still-relevant finding already raised, acknowledge agreement in its existing
thread and ask the author to consider it instead of posting a duplicate. Do not endorse unverified findings.

Use `writing-voice` review mode for the permitted review or private summary.
Summarize the outcome, evidence-backed findings, relevant impacts and
limitations, and verdict.

Invoke `acting-on-behalf` before posting; stop if unavailable or disclosure is
unresolved. Immediately before submission, recheck readiness and the full
tuple. The submission must atomically bind the reviewed head and base ref/SHA.
If no operation provides that binding, keep findings private and give the user
a manual submission handoff. On drift, refresh the diff and repeat affected
review steps. Submit one review only and include only required attribution.
