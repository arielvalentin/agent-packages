# Package catalog

This document is the authoritative inventory of installable packages in this repository.

## Package compatibility

The package manifests do not declare companion-package relationships. Add each
required package to the consuming repository's APM dependency list. Use an
`agent-defaults` release that contains the shared skills required by its
companions, including `acting-on-behalf` for user-facing writing.
If an older agent requires a [deprecated skill](../packages/agent-defaults/README.md#deprecated-skills),
upgrade that agent before or alongside `agent-defaults`.

| Package | Companion | Requirement and behavior |
| --- | --- | --- |
| `development-workflow` | `agent-defaults` | Required for `pr-lifecycle`, `acting-on-behalf`, and safety/review skills. |
| `code-reviewers` | `agent-defaults` | Required for `consensus-panel`, `acting-on-behalf`, and safety/review skills. |
| `agent-defaults` | `code-reviewers` | Optional. `code-reviewers` supplies `datadog-url-router`; without it, the Datadog gate stops access and reports that the skill is unavailable. |

## personal-agents

- Path: `packages/personal-agents`
- Manifest: `packages/personal-agents/apm.yml`
- Purpose: personal Awesome Copilot source variants without model presets
- Primitives: [three agents](../packages/personal-agents/README.md#includes);
  names, tools and bodies preserved
- License: upstream MIT, with pinned source and SHA-256 provenance
- Consumers: replace the matching three supplier dependencies, not same-name
  shadowing; see [installation](../packages/personal-agents/README.md#install)

## agent-defaults

- Path: `packages/agent-defaults`
- Manifest: `packages/agent-defaults/apm.yml`
- Purpose: repository-first defaults and shared skills for direct execution, safe public
  interactions, research, and reviews
- Primitives: [Repository instructions and shared skills](../packages/agent-defaults/README.md#includes), no agents
- Consumers: install alongside development and review agents that reference
  its skills; no mandatory coordinator routing

## development-workflow

- Path: `packages/development-workflow`
- Manifest: `packages/development-workflow/apm.yml`
- Purpose: optional architecture advice and implementation for code/config/script changes
- Companion: `agent-defaults` supplies `pr-lifecycle` and shared review rules
- Primitives:
  - Agents:
    - `system-architect`
    - `implementer`

## code-reviewers

- Path: `packages/code-reviewers`
- Manifest: `packages/code-reviewers/apm.yml`
- Purpose: combined performance and style code-review workflow
- Companion: `agent-defaults` supplies the `consensus-panel` JSON verdict schema
- Primitives:
  - Agents:
    - `perf-reviewer`
    - `style-reviewer`
  - Skill:
    - `datadog-url-router`
