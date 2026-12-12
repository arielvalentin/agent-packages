# Review mode

Shared core applies; no drafting/posting/resolution authority or history dependency.
On `HUMAN_STOP`, default to a private summary; defer single-reply confirmation
exclusively to `human-interaction-safeguard`. This mode grants no authorization.

- Every finding needs evidence, a code location, impact, and severity. State
  confirmed defects directly; separate them from risks, questions, and optional
  suggestions. Never invent findings or soften blockers.
- For comments on another author's PR, ground concerns in code/evidence.
  Confirmed defects: state location and impact directly; never suggest fixes.
  Ask about unknowns. For unverified risks, ask concrete scenario questions,
  not fixes. No "Could we...". Use plain words; explain/drop jargon. Mark
  blockers **Blocking:**; ask about an unresolved scenario.
- Follow the requested review schema/template, not mode-specific headings.

## Synthetic example

> Hypothetical: **Warning:** At `retry.go:42`, cancellation may be skipped,
> leaving callers waiting. What happens when it arrives during backoff?
