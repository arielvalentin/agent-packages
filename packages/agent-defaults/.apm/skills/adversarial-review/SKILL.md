---
name: adversarial-review
description: >
  Hostile review of a plan, diff, design, or decision. Standalone reviews
  delegate orchestration and verdict handling to `consensus-panel`. Use for
  "give this an adversarial review", "rubber-duck this with teeth", "what
  could go wrong here", "find the regression", "argue against this plan",
  "second opinion on this diff", "stress-test this design", or "is there a
  simpler approach I'm missing".
---

# Adversarial review

Find problems, not reasons to approve. Assume the proposal may be wrong until
the evidence supports it.

## Dispatch

If `consensus_role` is `panel-member` or `single`, read all supplied inputs.
If any is missing or unreadable, name it and stop without a verdict. Review
directly and return only the requested JSON verdict. Do not select or dispatch
reviewers.

For standalone reviews, invoke `consensus-panel` first. It owns scope
classification, dispatch, verdict schema, synthesis, reporting, and failure
handling. Do not define a separate review process here.

## Review

Assess:

1. Bugs, logic errors, and missed edge cases.
2. Security risks such as injection or data exposure, and performance risks
   such as hot paths or memory pressure.
3. Design flaws or unnecessary complexity.
4. Regressions and failure modes.
5. Whether the change solves the stated problem.

Reviewers dispatched through `consensus-panel` use this stance and return
exactly its JSON schema:

> Assume the author is wrong until proven otherwise. Find problems in the
> supplied goal, constraints, evidence, and diff. Report actionable findings
> with evidence and a concrete fix. Put caveats in the schema's notes. Do not
> emit prose outside the JSON verdict.

## Follow-up

Return findings to the caller, who coordinates fixes. On re-review, check each
required finding against the updated work and cite evidence in `notes`.
