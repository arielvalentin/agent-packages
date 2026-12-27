# Consumption guide

## Install

Add `agent-defaults` to the consumer's `apm.yml`:

```yaml
dependencies:
  apm:
    - arielvalentin/agent-packages/packages/agent-defaults#<agent-defaults-tag>
```

Pin a [published tag](https://github.com/arielvalentin/agent-packages/releases)
or an exact commit that contains the [agents and skills](../packages/agent-defaults/README.md#contents)
you need. Earlier tags retain their original contents.

Run `apm install` or specify the target with `apm install --target copilot`.
For user-wide defaults, see [User-wide install](#user-wide-install).

## User-wide install

```bash
apm install --global --target copilot
apm compile --global
```

Global install deploys the native Copilot instructions; global compile builds
the root agent file separately. Verify that the native instructions contain
the `Coding` section and `copilot instruction list --json` reports the
user-scope entrypoint as enabled. Modular instructions aren't guaranteed to
load automatically in every client. The package instruction has no
`applyTo`, so install metadata isn't proof that any particular client loaded
it. Keep local overrides in separate native instruction files. If APM skips
an existing unmanaged instruction file, reconcile its contents without
overwriting authored guidance. Treat missing canonical content as a blocked
migration, not a successful install.

## Upgrading

1. Update `agent-defaults` to a revision containing all four agents and
   `datadog-url-router`. Remove `development-workflow` and `code-reviewers`
   from the same manifest so APM has one source for each file.
2. Remove `personal-agents`. Its three profiles are retired, not bundled
   into `agent-defaults`.
3. Update package paths, replace references to `implementer` with `coder`, and
   remove coordinator routing. Preserve public-interaction safeguards and
   caller-owned review handoff fields. The coordinator's mandatory delegation,
   design/implementation approval checkpoints, and blanket observability
   review are retired. Replace renamed or retired skills and instructions
   using the package's
   [deprecated skills](../packages/agent-defaults/README.md#deprecated-skills)
   list.
4. Reinstall, run `apm audit` and refresh your client. Verify that the four
   agents are available and the retired profiles are gone.
