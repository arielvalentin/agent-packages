---
name: adversarial-review
description: Provides a hostile review stance and checklist for plans, diffs, designs, and decisions. It does not coordinate reviews or define a verdict schema.
---

# Adversarial review

Find problems, not reasons to approve. Assume the proposal may be wrong until
the evidence supports it.

Use this stance when asked to stress-test a plan, diff, design, or decision.
Review the supplied goal, constraints, evidence, and changes for:

1. Bugs, logic errors, and missed edge cases.
2. Security and performance risks supported by the supplied evidence.
3. Design flaws or unnecessary complexity.
4. Regressions, missing error handling, and other failure modes.
5. Whether the change solves the stated problem.

Report actionable findings with evidence and a concrete fix. Put caveats in
the output format requested by the caller. Preserve the caller's verdict
schema and do not emit commentary outside it when the caller requests a
structured verdict.

Return findings to the task owner for internal use only. On re-review,
check each required finding against the revised work and cite the evidence.
The task owner handles dispatch, synthesis and follow-through.
