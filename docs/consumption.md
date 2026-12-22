# Consumption guide

## Install

Add `agent-defaults` to the consumer's `apm.yml`:

```yaml
dependencies:
  apm:
    - arielvalentin/agent-packages/packages/agent-defaults#<agent-defaults-tag>
```

Pin a [published tag](https://github.com/arielvalentin/agent-packages/releases)
or an exact commit that contains the [agents and skills](../packages/agent-defaults/README.md#includes)
you need. Earlier tags retain their original contents.

Run `apm install` or specify the target with `apm install --target copilot`.
For user-wide defaults, follow the [native deployment instructions](../packages/agent-defaults/README.md#unconditional-copilot-deployment).

## Upgrading

1. Update `agent-defaults` to a revision containing all four agents and
   `datadog-url-router`. Remove `development-workflow` and `code-reviewers`
   from the same manifest so APM has one source for each file.
2. Remove `personal-agents`. Its three profiles are retired, not bundled
   into `agent-defaults`.
3. Update any package paths in your instructions and replace references to
   the `implementer` agent with `coder`. Remove
   [coordinator routing](../packages/agent-defaults/README.md#migration-from-coordinator)
   and check for [deprecated skills](../packages/agent-defaults/README.md#deprecated-skills).
4. Reinstall, run `apm audit` and refresh your client. Verify that the four
   agents are available and the retired profiles are gone.
