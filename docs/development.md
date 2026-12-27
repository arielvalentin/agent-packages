# Development guide

Edit the canonical files under `packages/agent-defaults/.apm/`, not
installed copies. See the [repository layout](repository-layout.md).

## Local validation

Install APM and Python 3 with PyYAML. CI uses APM v0.35.0. On macOS,
`script/setup` uses Homebrew to install Node.js and sets up the npm version
pinned in `package.json`. For later commands in your shell, use
`export PATH="$(brew --prefix node@26)/bin:$PATH"`.

From the repository root:

```bash
npm ci
node script/validate-frontmatter.js
bash script/check-cross-references.sh
script/validate-release-please
cd packages/agent-defaults
apm compile --validate --local-only
apm audit
```

Dependabot checks the `agent-defaults` APM manifest weekly for version updates.
It does not provide APM security updates.

## Verify installation

In a disposable consumer, add a local dependency to `apm.yml`:

```yaml
dependencies:
  apm:
    - path: /absolute/path/to/agent-packages/packages/agent-defaults
```

Run `apm install --target copilot` and `apm audit`. Compare the installed
agents, instructions, skills and references with the [package inventory](../packages/agent-defaults/README.md#contents).

Follow the [commit conventions](../AGENTS.md#commit-authoring) and
[release guide](releasing.md) when publishing.
