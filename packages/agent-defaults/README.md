# agent-defaults

Repository-first instructions and shared skills for direct agent execution.
This package installs no coordinator agent and requires no coordinator routing.

## Includes

Unconditional instructions in `.apm/instructions/`:

- `repository-work.instructions.md`: repository precedence, evidence, GitHub
  tool selection, and a conditional default implementation owner when
  `development-workflow` is installed.
- `skill-gates.instructions.md`: canonical entrypoints and mandatory interaction,
  posting, and bounded review gates.

Both use `description` frontmatter with no `applyTo` and are intended as
always-on defaults, not file-pattern rules or a substitute for repository
guidance. This source metadata and APM's no-`applyTo` classification do not
guarantee that every client includes the files. Repository conventions
prevail; safety and permission gates remain mandatory.

Skills:

- `acting-on-behalf`
- `adversarial-review`
- `consensus-panel`
- `git-publishing-safety`
- `pr-feedback-review`
- `pr-lifecycle`
- `pr-review-protocol`
- `resolve-github-user`
- `repository-access`
- `review-fix-loop`
- `tech-research`
- `writing-voice`

## Deprecated skills

[`handoff-envelope`](../../docs/deprecated/handoff-envelope.md) is deprecated
and no longer installed. Upgrade `development-workflow` and `code-reviewers`
alongside `agent-defaults` if their agents still load it.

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

## Policy ownership

Consumers keep before-action guards and missing-owner handling. Decision rules
live with these owners, rather than being copied into each workflow:

| Policy | Owner |
| --- | --- |
| GitHub tool selection | `repository-work.instructions.md` |
| Participants, posting approval, audience, disclosure, and attribution | `acting-on-behalf` |
| Acting on review feedback and resolving threads | `pr-feedback-review` |
| Signing and publication authorization | `git-publishing-safety` |
| PR phases and readiness | `pr-lifecycle` |
| Review classification, dispatch, verdicts | `consensus-panel` |
| Fix retries and escalation | `review-fix-loop` |
| Authoring and final reader check | `writing-voice` |

`pr-lifecycle` owns PR creation rules. If it is unavailable,
`acting-on-behalf` blocks PR creation, updates, and ready transitions instead
of restating them. Lifecycle phase references remain conditional; review-fix-loop
keeps its parameter contract and one example without repeating review-mode rules.

## Install and use

```yaml
dependencies:
  apm:
    - arielvalentin/agent-packages/packages/agent-defaults#<agent-defaults-tag>
```

Replace the placeholder with a [published package tag](https://github.com/arielvalentin/agent-packages/releases)
that includes `writing-voice`; `agent-defaults-v0.1.0` predates this skill.
Run `apm install --target copilot`. Invoke the appropriate agent directly and load skills when
their triggers apply. Keep an existing implementation assignment; otherwise
follow the installed execution package's default implementation owner.
The calling agent owns task scope, review handoffs, synthesis, and user gates.
For review dispatches, the caller records `explicit_multi_review` as a JSON
boolean in every handoff; missing or invalid values fail closed.

Unanswered authorization uses `acting-on-behalf`'s **Unanswered approval**.
Synthetic unavailable-user responses are not consent. Agents park gated work
without repeating the question, finish independent work, and list pending
decisions in their final summary.

New PR work stays local through implementation, validation, and the required
adversarial review/fix cycle. Only after local acceptance may `pr-lifecycle`
create an authorized draft PR. Passing local review does not grant publication
permission or bypass the later CI, remote-review, and readiness gates. Local
tracking does not need a PR number or URL.

Reviewer output may be raw JSON, one fenced JSON block, or one embedded
top-level JSON object. `consensus-panel` extracts the unique payload before
applying the same schema and finding checks; ambiguous or malformed payloads
remain invalid.

Install this package alone for its defaults and shared skills. Add
`development-workflow` for its agents or `code-reviewers` for its reviewers
and Datadog routing; both packages require the shared skills in this package.
Without `code-reviewers`, the Datadog gate deliberately stops access because
`datadog-url-router` is unavailable. See the [package compatibility
matrix](../../docs/package-catalog.md#package-compatibility).

## Unconditional Copilot deployment

Source metadata is `description` only; there is deliberately no `applyTo`.
With APM 0.32.0, project install deploys the two individual files under
`.github/instructions/`. APM reports that omitted `applyTo` applies globally;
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

Global install combines both instruction bodies into the APM-managed
`~/.copilot/copilot-instructions.md`. Global compile separately writes
`~/.copilot/AGENTS.md`; it does not deploy the two source filenames into
`~/.copilot/instructions/`. The native `copilot-instructions.md` is the
unconditional Copilot entrypoint. Merely installing skills or compiling a root
file does not prove that the native entrypoint loaded.

Verify both headings, `Repository work` and `Skill gates`, in the deployed
native file, then use `copilot instruction list --json` (or `/instructions` in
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

`writing-voice` is the canonical authoring policy for chat and drafted
artifacts. It defaults to the user's voice while preserving relevant evidence,
rationale, and uncertainty. It owns template-aware validation detail and the
final reader check; posting permission and audience screening remain in
the existing safeguard skills. The compact main skill is sufficient for routine
writing. It infers three modes from the task and loads only the relevant guide:
[proposal/discussion](.apm/skills/writing-voice/references/proposal-discussion.md)
for options and decisions, [review](.apm/skills/writing-voice/references/review.md)
for evidence-backed findings, or [defect reporting](.apm/skills/writing-voice/references/defect.md)
for observed/expected behavior and diagnosis. Modes add no commands, forced
headings, or authority to post; mixed tasks use only the applicable guidance.
Load [artifact-authoring detail](.apm/skills/writing-voice/references/artifact-authoring.md)
when authoring PR descriptions or handling template, validation, or policy/config
detail. PR descriptions focus on value and supported before/after behavior in
the user's voice, link issues without retelling them, and preserve complete
repository templates. They omit routine passing validation noise, not failures,
risks, required answers, material evidence, or new reviewer-performed steps.

Load its [voice calibration](.apm/skills/writing-voice/references/voice-patterns.md)
only when useful. It summarizes concrete explanations, focused questions,
explicit tradeoffs, and the distinction between requirements and optional
suggestions. Current preferences take precedence.

The unconditional skill entrypoints point to `writing-voice` rather than
duplicate its rules. Update `agent-defaults`
alongside development/review agents that reference this skill.

## Migration from coordinator

Replace the coordinator dependency with `agent-defaults` and remove mandatory
coordinator routing from consumer instructions. Preserve public-interaction
gates and caller-owned review handoff fields. The coordinator package's final
published tag remains available, but current `main` no longer ships the
package. This is the canonical source for shared-skill changes.

The coordinator's mandatory delegation, fixed one-to-three clarification
questions, design and implementation approval checkpoints, and blanket
pre-PR observability review are retired. Work directly or use the conditional
implementer delegation described in the repository-work instructions. Continue
to follow applicable authorization, clarification, repository approval, and
observability requirements.

## Safeguards

[Acting on behalf](.apm/skills/acting-on-behalf/SKILL.md#interacting-with-people)
requires draft approval when the agent sees another human in a GitHub conversation.
Unknown authors follow the automation path. A partial read alone doesn't trigger
approval, so the agent may miss a human reply.
Approval to reply does not authorize a code change or thread resolution. Those
decisions belong to [PR feedback review](.apm/skills/pr-feedback-review/SKILL.md).

Native Copilot Evals definitions cover author classification, draft approval
for posts to another human, unanswered approval, and action scope. The eight
instruction-file cases are mapped by staging their source instructions as
native custom instructions. Both smoke and full selections pass offline mapping
and schema preflight; those checks do not prove model behavior. The latest full
model run had assertion failures, including writing-voice case 121. Native
stimuli block shell execution unless a case simulates a specific read. Test
scenarios never authorize a live public action.

Review handoff validation does not replace public-interaction safeguards.
Research remains source-bounded fact finding, not duplicated consensus work.
