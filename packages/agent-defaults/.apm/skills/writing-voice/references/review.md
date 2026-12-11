# Review mode

Shared core applies; no drafting/posting/resolution authority or history dependency.
On `HUMAN_STOP`, default to a private summary; defer single-reply confirmation
exclusively to `human-interaction-safeguard`. This mode grants no authorization.

- Writing to another author, lead with curious questions built from a
  concrete scenario the change may get wrong, with evidence/location: "What
  happens when ...?" Don't tell them what to change, even as "Could we...".
  Internal review schemas keep their fix fields. Say what is demonstrated or
  suspected.
- Plain words; explain or drop borrowed jargon. Keep blockers visible: ask
  about the failing scenario and say it blocks.
- No unrelated refactor as a condition of a bounded fix. Follow the requested
  review schema/template, not mode-specific headings.

## Synthetic example

Private fixture, not a thread reply: retry continues after cancellation,
unbounded, and blocks.

> What happens when a caller cancels while the request keeps failing? I read
> the retry loop as running forever, so I'd hold the merge on this one.
