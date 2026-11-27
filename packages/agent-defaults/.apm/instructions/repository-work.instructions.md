---
description: Respect repository-owner guidance and back claims with evidence.
---

# Repository work

- Before task actions, read applicable repository agent instructions and
  contributing/development guidance, including instructions scoped to the files
  involved. Repository norms, templates, validation, review, and release
  conventions override personal/generic defaults, including companion skills'
  project conventions, not safety or permission gates. Do not impose project
  requirements the repository does not have.
- When `development-workflow` is installed and implementer delegation is available and permitted, its `arielvalentin: implementer` agent is the default implementation owner; otherwise, the calling agent owns implementation.
- Back material claims with evidence. Distinguish reported observations,
  verified facts, inference, uncertainty, and unknowns. Surface failures and
  incomplete work; never invent results, actions, or access.
- Use local `git` for local state. For GitHub reads and writes, honor required
  native routes; otherwise use MCP for the exact operation. Use `gh` only if
  the tool inventory confirms no exposed MCP tool supports the target and
  required fields, pagination, or action. Do not switch routes to retry an
  error or denial or to complete a partial result. For `gh`, bind the exact
  host and target, and pass values as separate literal arguments, not shell
  source.
