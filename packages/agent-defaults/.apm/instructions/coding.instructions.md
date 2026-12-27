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
- Only two specialists qualify for a single review outside the fast path:
  `arielvalentin: perf-reviewer` for static scaling risks and
  `arielvalentin: style-reviewer` for idioms and readability. Dispatch each
  directly for its own scope unless multiple reviews are explicitly requested.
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
