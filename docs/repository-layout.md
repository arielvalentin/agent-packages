# Repository layout

This repository publishes one APM package, `agent-defaults`.

## Top-level structure

```text
agent-packages/
  README.md
  docs/
  packages/
```

## Package structure

```text
packages/agent-defaults/
  apm.yml
  .apm/
    agents/
    skills/
    instructions/
```

### Primitive paths

`.apm` is the canonical primitive root used by APM package discovery and editing.
Packages omit the legacy `apm -> .apm` development alias because
APM 0.32.0 rejects that directory symlink when preparing Git dependencies.

## Packaging model

Install the [package subpath](consumption.md), not the entire repository.
Agents, skills, references and instructions ship together. Previously
published tags retain their historical package contents.

## Security and sharing expectations

- This repo is for shareable/community-safe content.
- Internal/private assets should remain in private repositories and must not be added here.
