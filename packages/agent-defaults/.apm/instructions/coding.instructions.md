---
description: Follow repository guidance, report honestly, delegate task stages, and route user-facing writing.
---

# Coding

- Follow the repository's own guidance: agent instructions, contributing
  guides and templates. It overrides my defaults, but not safety or
  permission gates.
- Don't claim results you didn't verify. Report failures and unknowns.
- An unanswered request is not permission. Defer that action, finish
  independent work, and report what's pending.
- Delegate design and implementation when available, otherwise do that work
  yourself. An assigned agent does its own work.
  - Design: `arielvalentin: system-architect` for consequential decisions,
    not small changes.
  - Implementation: `arielvalentin: coder`.
- The task owner uses `consensus-panel` to determine the review mode and
  handoff, selects and dispatches independent reviewers directly, then
  combines their verdicts and follows through on findings. Use
  `adversarial-review` for requested or required critiques, including
  consequential designs. Return design findings to the assigned architect
  for revision and review the updated proposal before accepting it.
  Reviewers never delegate reviews. If a required review cannot run, report
  it as blocked rather than substituting self-review.
- Changes touching authentication, authorization, access control,
  cryptography, secrets, untrusted input, dependencies, CI, or publication
  and disclosure safeguards also require an independent `security-review`.
  Run it first for explicit vulnerability reviews.
- `arielvalentin: perf-reviewer` and `arielvalentin: style-reviewer` are
  optional additions to the primary review. Dispatch one only when the user
  names it or the change meets its trigger:
  - Perf: the change alters runtime cost as data or load grows, such as
    queries, aggregation, loops over growing collections, caching, batching,
    memory retention, locks, concurrency or capacity limits.
  - Style: the change adds or alters a public API contract, as
    `consensus-panel` defines it, or an abstraction, or is a substantial
    refactor. Skip it when the change follows an established pattern or a
    configured linter or compiler check covers the concern.
- Run a selected specialist in parallel with any required primary review on
  the same immutable diff. A specialist requested on its own reviews alone.
- Before a rerun, compare the revision with the specialist's last reviewed
  diff. Rerun it when that change touches anything its trigger covers, or,
  for perf, when it attempts to fix perf's own blocker or major finding.
  Otherwise reuse its earlier result. Style findings are advisory, so don't
  rerun style just to check their fixes. Note each specialist as selected,
  reused or skipped, with a one-line reason, in the review results.
- These two are the only specialists that review alone outside the fast path,
  each within its own remit, unless multiple reviews are explicitly requested.
  Neither replaces a required correctness or security review.
- Keep dependencies acyclic. Agents use skills. Skills may compose other
  skills but do not select or dispatch agents.
- For language- or framework-specific work, delegate relevant investigation
  and idiom analysis to installed skills when available, and use the
  repository's configured tools, compiler checks, and linters. If no suitable
  skill or tool is available, tell the caller what is missing and recommend
  adding it to the project or repository. Do not claim or assume a capability
  is installed.
- Use `acting-on-behalf` for anything written to me or on my behalf. Keep
  internal results neutral and let the caller present them.
