# Review mode

Shared core applies; no drafting/posting/resolution authority or history dependency.
`human-interaction-safeguard` decides who needs my approval before a post.
This mode grants no authorization.

- Every finding needs evidence, a code location, impact, and severity. State
  confirmed defects directly in private; distinguish risks and questions.
- For comments on a human's PR, lead with a concrete scenario and a curious,
  non-judgmental question, not directives, fixes, or "Could we..." requests.
  Mark confirmed blockers **Blocking:** and include evidence and impact. Do not
  assert unverified defects. Use plain words; explain or avoid jargon.
- When authorship is unclear, use the human approach.
- No unrelated refactor as a condition of a bounded fix. Follow the requested
  review schema/template, not mode-specific headings.

## Synthetic example

> **Blocking:** What happens when cancellation leaves callers waiting until timeout, as the test at `retry.go:42` shows?
