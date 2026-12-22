# agent-packages

[agent-defaults](packages/agent-defaults/README.md#includes) is a single APM
package for design, implementation, research and code review. It includes
repository instructions, four agents and their shared skills.

## Install

Add one dependency to your `apm.yml`:

```yaml
dependencies:
  apm:
    - arielvalentin/agent-packages/packages/agent-defaults#<agent-defaults-tag>
```

Choose a [published tag](https://github.com/arielvalentin/agent-packages/releases)
that includes the agents you need. Run `apm install --target copilot`.
If you used separate packages, follow the [upgrade instructions](docs/consumption.md#upgrading).

## Documentation

- [Agents, skills and usage](packages/agent-defaults/README.md)
- [Installation and migration](docs/consumption.md)
- [Repository layout](docs/repository-layout.md)
- [Local development](docs/development.md)
- [Releases](docs/releasing.md)

## License

[Apache-2.0](LICENSE)
