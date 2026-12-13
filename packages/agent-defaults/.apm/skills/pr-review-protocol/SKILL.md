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

Note the current head SHA and compare it with the `commit_id` on the latest
submitted review. A different SHA means commits have been pushed since that
review. If that review has no commit ID or none exists, use the current head as
the baseline. Review the current PR diff, not a previously saved diff.

## 1. CI gate

- If the PR is a draft or its required checks are not passing, wait. If the
  user explicitly asks for an early review, keep findings private; do not
  submit a GitHub review.
- Otherwise, proceed with the review.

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

Run `code-review` through `consensus-panel` on the current PR diff. Share the
PR context so reviewers do not repeat fact-finding:

- Focus on high-confidence bugs, security vulnerabilities, and logic errors.
- Flag broken contracts, missing error handling, and edge cases.
- Note test gaps for changed behavior.
- Require evidence for every finding: official documentation, specifications,
  related issues or PRs, or repository conventions.

Then make the specialist reviewer decision in `review-fix-loop`'s
§ Specialist reviewer selection for the same current PR diff and shared
context. Run each selected specialist review-only, with no fixer dispatch,
and pass the caller's `explicit_multi_review` unchanged. Record each decision
locally.

## 4. Adversarial intent coverage

Run `adversarial-review` through `consensus-panel` with the intent, issue
context, and current PR diff.
Ask them to determine:

1. Whether the diff fully implements the stated intent and acceptance criteria.
2. Whether claimed scenarios, edge cases, error paths, concurrency, or rollback
   behavior are incomplete.
3. Whether shared code, defaults, or public API contracts could regress.

## 5. Impact

Assess relevant system and documentation impacts beyond the changed lines.
Use any `perf-reviewer` result from §3; do not dispatch it again here.

## 6. Tooling coverage

Check reviewer/tool coverage for the diff's languages and frameworks. Disclose
gaps that may hide language-specific idiom or safety issues and tell the user
which limitations affect this review. Report a specialist selected in §3 that
could not run as `unavailable`; never claim it ran. Suggest a known tool or reviewer.
Do not claim comprehensive coverage without adequate tooling.

## 7. Post one review

Draft feedback without a reply gate. Before replying to an existing comment,
apply `human-interaction-safeguard`; if unavailable, fail closed as `HUMAN_STOP`
for replies. A draft does not permit posting; reply permission never permits
resolution or merging.
Compare findings with existing PR comments and reviews. For a confirmed,
still-relevant finding already raised, acknowledge agreement in its existing
thread and ask the author to consider it instead of posting a duplicate. Do not endorse unverified findings.

Use `writing-voice` review mode for the permitted review or private summary.
Summarize the outcome, evidence-backed findings, relevant impacts and
limitations, and verdict.

Invoke `acting-on-behalf` before posting; stop if unavailable or disclosure is
unresolved. Immediately before submission, confirm the PR is still ready and
its head SHA still matches the reviewed diff. If it is no longer ready, wait.
If its head changed, refresh and review the new changes before submitting.
This detects new commits, not base-branch-only changes or a push racing with
submission.
Submit one review only. If the available operation cannot submit it, keep
findings private and give the user a manual submission handoff. Include only
required attribution.
