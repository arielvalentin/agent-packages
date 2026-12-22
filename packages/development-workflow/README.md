# development-workflow

Design-and-implementation package for code and configuration changes.

## Includes

- Agents:
  - `system-architect`
  - `implementer`

## Use

Use the implementer directly for an accepted task. System Architect is an
optional specialist for requested architecture advice or explicitly delegated
consequential design decisions, not a required step before implementation.
Small questions get inline answers without a design file, plan-approval step,
follow-up ritual or another agent hop.

Create a design artifact only when requested, relevant to a consequential
decision, or needed downstream. Use relevant sections rather than a fixed
eleven-section template. Consequential designs still cover realistic failures
and mitigations, plus rollout/migration/recovery risks where applicable. Ask
when genuinely missing requirements block a sound decision, not merely because
there is no prior artifact.

## Required companion skills

Install `agent-defaults` alongside this package for `pr-lifecycle`,
`acting-on-behalf`, and supporting safety/review skills:

```yaml
dependencies:
  apm:
    - arielvalentin/agent-packages/packages/agent-defaults#<agent-defaults-tag>
    - arielvalentin/agent-packages/packages/development-workflow#<development-workflow-tag>
```

Replace both placeholders with compatible published package tags. Select an
`agent-defaults` release that routes user-facing writing through `acting-on-behalf`;
see [releases](https://github.com/arielvalentin/agent-packages/releases).

Invoke the agents directly or delegate with the goal, acceptance criteria,
constraints, and any relevant artifacts in the task prompt. No coordinator
agent is required. When called directly, scope questions and user gates
return to the user.

The implementer uses `git-publishing-safety` for commits and pushes and
`pr-lifecycle` for PR authorization, creation timing, titles, templates
and merge. Implementation and required adversarial review/fix cycles stay
local until accepted. No PR number is needed to begin or resume local work.
The implementer uses `review-fix-loop` to address feedback and failed checks
until the assigned work is verified or blocked.
Delegated implementers leave commits, pushes and PRs to the caller unless
assigned those actions.
