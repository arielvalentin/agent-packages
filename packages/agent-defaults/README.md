# agent-defaults

Repository instructions, development and review agents, and shared skills.
This package installs no coordinator agent and requires no coordinator routing.

## Includes

[Coding](.apm/instructions/coding.instructions.md) covers
repository conventions, evidence, which agent handles each task stage and
user-facing writing.

Agents:

- [Coder](.apm/agents/coder.agent.md) works on assigned changes. It replaces
  the former `implementer` agent.
- [System architect](.apm/agents/system-architect.agent.md) provides optional
  design advice. It checks consequential designs with `tech-research` and
  `adversarial-review`. You don't need a design review to start an
  implementation.
- [Performance reviewer](.apm/agents/perf-reviewer.agent.md) checks scaling
  risks without running live profiles.
- [Style reviewer](.apm/agents/style-reviewer.agent.md) gives nonblocking
  feedback on idioms, design patterns and readability.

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

It also installs
[`commit-message-storyteller`](https://github.com/github/awesome-copilot/tree/162f673bfd07588d9b5ae48517b5327cbe93dc54/skills/commit-message-storyteller)
from `github/awesome-copilot`, pinned to a commit. `git-workflow` uses it to
draft commit messages.

## Deprecated skills

[`handoff-envelope`](../../docs/deprecated/handoff-envelope.md) is deprecated
and no longer installed. [Migrate older agents](../../docs/consumption.md#upgrading)
that still load it.

Pass the goal, acceptance criteria, constraints, and any relevant artifacts
directly in the task prompt. Return results inline unless a file is needed.
Use the requested path or a runtime-provided session directory outside the
working tree. If you cannot save the file, return the result inline and say why.
Delegated reviewers still require the caller's `explicit_multi_review`
boolean. Follow [`consensus-panel`](.apm/skills/consensus-panel/SKILL.md)
for reviewer roles, prompts, and JSON verdicts. If a supplied input is
missing or unreadable, name it and stop without a verdict.

[`stage-pr`](../../docs/deprecated/stage-pr.md) is deprecated and no longer
installed. This package no longer provides PR previews. Remove calls to the
skill from your instructions. Upgrading `agent-defaults` does not remove a
separately installed copy.

[`pr-feedback-review`](../../docs/deprecated/pr-feedback-review.md) is
deprecated and no longer installed. Use [PR lifecycle](.apm/skills/pr-lifecycle/SKILL.md#handle-feedback)
for a single comment or thread without starting CI monitoring or merging
the PR. On a merged or closed PR, you can still assess comments and send
authorized replies. Follow-up work requires a separate issue or pull request.

## Policy ownership

These skills own the shared rules:

| Policy | Owner |
| --- | --- |
| User-facing communication, drafts, participants, posting approval, disclosure and attribution | `acting-on-behalf` |
| Local commits, signing, history changes and push authorization | `git-workflow` |
| PR authorization, creation, titles, CI, feedback, thread resolution and merge | `pr-lifecycle` |
| Review classification, dispatch, verdicts | `consensus-panel` |
| Working through feedback until the assignment is complete or blocked | `review-fix-loop` |
| Voice and final reader check, used only by `acting-on-behalf` | `writing-voice` |

`consensus-panel` returns neutral results or failures to the calling agent.
The caller handles questions and presents the findings to the user.

Replace links to individual phases with the single
[PR lifecycle skill](.apm/skills/pr-lifecycle/SKILL.md).

`pr-lifecycle` reads the applicable `CONTRIBUTING` guides, uses the
repository's PR template and keeps the title and description current as
commits change. The description explains the problem, why it matters and
how the changes address it instead of listing edits line by line. All PR
writing goes through `acting-on-behalf`, which loads `writing-voice`.

If a skill or reference can't be read, the lifecycle tells the user and
continues. Only actions that depend on unverified checks or approvals wait.

The task owner chooses optional reviewers and follows through on feedback.
Keep fixing and verifying while you're making progress. If you're stuck,
explain what would unblock you. Passing review doesn't expand the assignment.

Assigning a repository change covers opening the task branch's PR in that
repository, marking it ready and merging once all requirements are met.
The owner confirms the merge or reports what's blocking it. A queue entry
isn't a merge. Stop at any earlier endpoint the user sets. For example,
"fix this and open a PR" doesn't include merging. If the scope is unclear
or the PR contains unrelated work, ask before marking it ready or merging.

Resolve all blockers before merging. Address high-priority concerns unless
the reviewer or maintainer explicitly agrees to defer a nonblocking one.
Other nonblocking suggestions can go into an immediate follow-up PR.

## Install and use

```yaml
dependencies:
  apm:
    - arielvalentin/agent-packages/packages/agent-defaults#<agent-defaults-tag>
```

Replace the placeholder with a [published package tag](https://github.com/arielvalentin/agent-packages/releases)
that includes the agents and skills you need.
Run `apm install --target copilot`. Invoke the appropriate agent directly and
load skills when their triggers apply.
The calling agent owns task scope, review handoffs, synthesis, and user gates.
For review dispatches, the caller records `explicit_multi_review` as a JSON
boolean in every handoff; missing or invalid values fail closed.

An unanswered request isn't permission. Defer that action, finish independent
work and report what's pending.

New PR work stays local through implementation, validation, and the required
adversarial review/fix cycle. Only after local acceptance may `pr-lifecycle`
create an authorized draft PR. Passing local review does not grant publication
permission or bypass the later CI, remote-review, and readiness gates. Local
tracking does not need a PR number or URL.

Reviewer output may be raw JSON, one fenced JSON block, or one embedded
top-level JSON object. `consensus-panel` extracts the unique payload before
applying the same schema and finding checks; ambiguous or malformed payloads
remain invalid.

A delegated `coder` leaves commits, pushes and PRs to the caller unless
assigned those actions. Give reviewers the diff, scope and relevant context.
They return the shared `consensus-panel` JSON verdict.

## Datadog routing

The [Datadog router](.apm/skills/datadog-url-router/SKILL.md) includes its
[URL map](.apm/skills/datadog-url-router/references/url-map.md). Use Datadog
MCP for account data. Only a persistent rate limit after one retry permits
the router's `pup` fallback. The user handles any required login. The
`dd-pup` and `dd-docs` helpers are separate from this package.

## Unconditional Copilot deployment

Source metadata is `description` only; there is deliberately no `applyTo`.
Project install deploys the instruction under `.github/instructions/`.
APM reports that omitted `applyTo` applies globally;
that classification is not a cross-client loading guarantee. In VS Code's
Local harness, description-only instructions can be selected on demand, and
`applyTo` has no default pattern. Copilot CLI documentation describes the
native user-wide entrypoint below but does not establish a general loading
guarantee for every modular no-`applyTo` file.

For user-scope defaults from the global APM manifest:

```bash
apm install --global --target copilot
apm compile --global
```

Global install includes the instruction in the APM-managed
`~/.copilot/copilot-instructions.md`. Global compile separately writes
`~/.copilot/AGENTS.md`; it does not deploy the source file into
`~/.copilot/instructions/`. The native `copilot-instructions.md` is the
unconditional Copilot entrypoint. Merely installing skills or compiling a root
file does not prove that the native entrypoint loaded.

Verify the `Coding` heading in the deployed native file, then use
`copilot instruction list --json` (or `/instructions` in
an interactive session) to confirm the user-scope Home entrypoint is enabled.
Start a new or resumed session after changing instructions.

APM preserves an existing unmanaged `copilot-instructions.md` and can return
success while skipping its deployment. Treat missing canonical content as a
blocked migration, not success; reconcile ownership without force-overwriting
authored policy. Keep personal/local overrides in a separate native
`~/.copilot/instructions/*.instructions.md` module rather than editing APM's
managed root. This package includes a public writing-voice reference to
`@arielvalentin`; it contains no signing-key paths, host setup, or private
tooling policy.

## Writing

`apm install --target copilot` discovers `.apm/skills/writing-voice/` and installs
the complete directory, including `references/`, into the consumer's
`.agents/skills/writing-voice/`. Modes need no separate dependency or export entry.

The `coding` instructions route chat and drafts through `acting-on-behalf`. Only
`acting-on-behalf` loads `writing-voice`. Internal results stay neutral
until the caller presents them to the user.

`writing-voice` preserves evidence, rationale and uncertainty. It selects
the relevant guide for the task:
[proposal/discussion](.apm/skills/writing-voice/references/proposal-discussion.md)
for options and decisions, [review](.apm/skills/writing-voice/references/review.md)
for evidence-backed findings, or [defect reporting](.apm/skills/writing-voice/references/defect.md)
for observed/expected behavior and diagnosis. Modes add no commands, forced
headings, or authority to post; mixed tasks use only the applicable guidance.
The [artifact-authoring guide](.apm/skills/writing-voice/references/artifact-authoring.md)
covers PR descriptions, templates, validation and policy details.
PR descriptions focus on value and supported before/after behavior in
the user's voice, link issues without retelling them, and preserve complete
repository templates. They omit routine passing validation noise, not failures,
risks, required answers, material evidence, or new reviewer-performed steps.

The [voice calibration guide](.apm/skills/writing-voice/references/voice-patterns.md)
summarizes concrete explanations, focused questions,
explicit tradeoffs, and the distinction between requirements and optional
suggestions. Current preferences take precedence.

## Migration from coordinator

Replace the coordinator dependency with `agent-defaults` and remove mandatory
coordinator routing from consumer instructions. Preserve public-interaction
gates and caller-owned review handoff fields. The coordinator package's final
published tag remains available, but current `main` no longer ships the
package. This is the canonical source for shared-skill changes.

The coordinator's mandatory delegation, fixed one-to-three clarification
questions, design and implementation approval checkpoints, and blanket
pre-PR observability review are retired. Continue to follow applicable
authorization, clarification, repository approval, and observability
requirements.

## Safeguards

[Acting on behalf](.apm/skills/acting-on-behalf/SKILL.md#interacting-with-people)
requires draft approval when the agent sees another human in a GitHub conversation.
Unknown authors follow the automation path. A partial read alone doesn't trigger
approval, so the agent may miss a human reply.
Approval to reply does not authorize a code change or thread resolution. Those
decisions belong to [PR lifecycle](.apm/skills/pr-lifecycle/SKILL.md#handle-feedback).

Review handoff validation does not replace public-interaction safeguards.
Research remains source-bounded fact finding, not duplicated consensus work.
