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
- An existing implementation assignment takes precedence: the assigned session
  implements directly, without delegating to another implementer. Only when
  implementation is unassigned, use `arielvalentin: implementer` if
  `development-workflow` is installed and delegation is available and permitted;
  otherwise, the calling agent implements directly.
- Back material claims with evidence. Distinguish reported observations,
  verified facts, inference, uncertainty, and unknowns. Surface failures and
  incomplete work; never invent results, actions, or access.
- Use local `git` for repository state. For GitHub, honor required native
  routes first; otherwise use exact MCP. If MCP has no match, use an exact
  native tool when available. Use `gh` only after complete MCP/native discovery
  proves no exact tool exists for the bound host/target, and name the gap.
  Incomplete discovery means continue or stop. Errors, denials, or partial
  results never authorize `gh` or route switching. Stop if a required native
  route is unavailable or unverified. Bind host/target; pass literal arguments,
  not shell source.
