# Review mode

Shared core applies; no drafting/posting/resolution authority or history dependency.
On `HUMAN_STOP`, feedback may be drafted privately; defer posting confirmation
to `human-interaction-safeguard`. This mode grants no posting authorization.

- Every finding needs evidence, a code location, impact, and severity. In
  private summaries, state confirmed defects directly and distinguish risks,
  questions, and optional suggestions. Never invent findings or soften blockers.
- For comments on a human's PR, use a curious, respectful tone and ground
  concerns in code/evidence. For a scenario not addressed in the PR description
  or documentation, ask what happens rather than "Can we" or "Can you" make a
  change. Ask about the reasoning behind departures from standards or idioms.
  Distinguish confirmed impact from unknowns and mark blockers **Blocking:**.
  Use plain words; explain or avoid jargon.
- For agent- or bot-authored changes, give direct, actionable feedback. If
  authorship is unclear, use the human approach.
- Follow the requested review schema/template, not mode-specific headings.

## Synthetic example

> Hypothetical: **Warning:** At `retry.go:42`, cancellation may be skipped,
> leaving callers waiting. What happens when it arrives during backoff?
