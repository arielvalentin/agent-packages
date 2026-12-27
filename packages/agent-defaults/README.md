# agent-defaults

Shared repository guidance, development and review agents, and skills.

## Contents

Instruction:

- [Coding](.apm/instructions/coding.instructions.md) routes task stages and
  user-facing writing.

Agents:

- [`arielvalentin: coder`](.apm/agents/coder.agent.md) implements assigned
  work.
- [`arielvalentin: system-architect`](.apm/agents/system-architect.agent.md)
  advises on consequential design and validates recommendations with
  `tech-research` and independent `adversarial-review`.
- [`arielvalentin: perf-reviewer`](.apm/agents/perf-reviewer.agent.md) reviews
  scaling risks through static analysis.
- [`arielvalentin: style-reviewer`](.apm/agents/style-reviewer.agent.md) gives
  nonblocking feedback on idioms, patterns, and readability.

Skills:

- `acting-on-behalf`
- `adversarial-review`
- `consensus-panel`
- `datadog-url-router`
- `git-workflow`
- `pr-lifecycle`
- `pr-review`
- `resolve-github-user`
- `review-fix-loop`
- `tech-research`
- `writing-voice`

The package also installs
[`commit-message-storyteller`](https://github.com/github/awesome-copilot/tree/162f673bfd07588d9b5ae48517b5327cbe93dc54/skills/commit-message-storyteller)
from `github/awesome-copilot`, pinned to a commit. `git-workflow` uses it to
draft commit messages.

## Install

Add a published package tag to the consumer's `apm.yml`:

```yaml
dependencies:
  apm:
    - arielvalentin/agent-packages/packages/agent-defaults#<agent-defaults-tag>
```

Then run `apm install --target copilot`. See the
[consumption guide](../../docs/consumption.md) for user-wide installation and
upgrade steps.

Invoke agents directly and load skills when their triggers apply. The
[coding instructions](.apm/instructions/coding.instructions.md) describe task
routing and the acyclic agent-skill dependency rule. Agents coordinate work;
skills provide focused capabilities and may compose other skills, but they
do not dispatch agents. Use installed language-specific skills and
repository tooling to augment agents; recommend adding a suitable capability
when none is available. Each skill owns its own policy; the main owners are:

| Policy | Owner |
| --- | --- |
| Communication, audience, disclosure, and attribution | [`acting-on-behalf`](.apm/skills/acting-on-behalf/SKILL.md) |
| Commits, signing, history, and pushes | [`git-workflow`](.apm/skills/git-workflow/SKILL.md) |
| PR lifecycle, feedback, and merge | [`pr-lifecycle`](.apm/skills/pr-lifecycle/SKILL.md) |
| Reviewer selection, dispatch, and follow-through | [Task owner](.apm/instructions/coding.instructions.md) |
| Review scope and verdict contract | [`consensus-panel`](.apm/skills/consensus-panel/SKILL.md) |
| Fixing review feedback through completion or blockage | [`review-fix-loop`](.apm/skills/review-fix-loop/SKILL.md) |
| Writing voice, loaded by `acting-on-behalf` | [`writing-voice`](.apm/skills/writing-voice/SKILL.md) |

The task owner dispatches reviewers directly and combines their verdicts.
Reviewers never delegate another review.
The task owner dispatches `arielvalentin: perf-reviewer` and
`arielvalentin: style-reviewer` only when the user names them or a change meets
their triggers in the coding instructions. Each reviews its own scope directly
unless multiple reviews are explicitly requested.

An unanswered request is not permission. Public replies follow
[`acting-on-behalf`](.apm/skills/acting-on-behalf/SKILL.md). Approval to post
does not authorize code changes or thread resolution. Assignment, readiness,
merge authorization, and confirmation of merge completion follow
[`pr-lifecycle`](.apm/skills/pr-lifecycle/SKILL.md).

## Deprecated skills

Renamed or merged:

- `git-publishing-safety` is now [`git-workflow`](.apm/skills/git-workflow/SKILL.md).
- `human-interaction-safeguard` is now part of
  [`acting-on-behalf`](.apm/skills/acting-on-behalf/SKILL.md#interacting-with-people).
- `pr-review-protocol` is now [`pr-review`](.apm/skills/pr-review/SKILL.md).
- The `repository-work` and `skill-gates` instructions are now the
  [`Coding`](.apm/instructions/coding.instructions.md) instruction.

Retired:

- `repository-access`: follow each repository's own guidance. Keep private
  access notes in your own instructions, not in this package.
- `handoff-envelope`: pass goals, constraints, and artifacts in the native task
  prompt and return results directly. Delegated reviews require the caller's
  `explicit_multi_review` JSON boolean. See `consensus-panel`.
- `stage-pr`: [historical guidance](../../docs/deprecated/stage-pr.md) is no
  longer distributed. Remove calls to the skill from your instructions;
  upgrading does not remove a separately installed copy. Do not run
  PR-controlled code on the host; report staging unavailable without an
  authorized preview route.
- `pr-feedback-review`: use
  [`pr-lifecycle`'s feedback handling](.apm/skills/pr-lifecycle/SKILL.md#handle-feedback)
  for feedback without CI monitoring or merging. On a closed or merged PR,
  limit work to requested assessments and authorized replies; put follow-up
  work in a separate issue or PR.

See the [consumption guide](../../docs/consumption.md) when upgrading older
packages. The legacy coordinator package is retired; its historical tags remain
available.
