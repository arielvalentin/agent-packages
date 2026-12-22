# code-reviewers

Code review package focused on static performance/scalability and style/idioms.

## Includes

- Agents:
  - `perf-reviewer`
  - `style-reviewer`
- Skill:
  - `datadog-url-router`

## Use

Use this package when you want both static performance/scalability review and idiomatic/style review, with standardized Datadog URL routing guidance.

The task owner decides when performance or style expertise would help.
Run requested and required reviews. Style advice alone doesn't block a change.

## Required companion skills

Install `agent-defaults` alongside this package for `consensus-panel`,
`acting-on-behalf`, and supporting safety/review skills:

```yaml
dependencies:
  apm:
    - arielvalentin/agent-packages/packages/agent-defaults#<agent-defaults-tag>
    - arielvalentin/agent-packages/packages/code-reviewers#<code-reviewers-tag>
```

Replace both placeholders with compatible published package tags. Select an
`agent-defaults` release that routes user-facing writing through `acting-on-behalf`;
see [releases](https://github.com/arielvalentin/agent-packages/releases).

Invoke reviewers directly with a diff, files, or code to review. When
delegating, supply the review scope, context, and the caller's unchanged
`explicit_multi_review` boolean. Reviewers return the shared JSON verdict
and do not run live profiles.

## Datadog routing

`datadog-url-router` includes its own `references/url-map.md`; APM deploys the
complete skill directory. Datadog MCP is the primary route for account data.
`pup` is used only when an MCP request remains rate-limited after one retry, and
only for that operation after checking `pup auth status`, loading `dd-pup` as
the CLI helper, and verifying the installed CLI syntax. Install `dd-docs` for
public Datadog documentation; no other MCP failure permits a `pup` fallback.
The user performs any login required for the CLI fallback.
