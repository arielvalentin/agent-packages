# Review

- Be curious, not judgmental. Point to the code and ask what happens in the
  scenario that concerns you. Leave room for context you may have missed.
- If a change seems unrelated, ask how it fits the issue or PR before assuming
  it's out of scope.
- For confirmed blockers, explain the evidence, impact, and required change.
- When suggesting a refactor, point to the related code and explain why the
  change helps. Favor patterns familiar to the language, framework, and repository.
  Suggest a follow-up PR when the refactor isn't needed for this fix.

## Examples

> If the caller cancels while we're waiting to retry, what stops us from
> retrying indefinitely?

> It looks like we're duplicating the backoff logic in `retryUpload` here.
> Would you consider extracting a shared `RetryPolicy` in a follow-up PR?
> That way we wouldn't have to fix the same bug in both places.

> I'm not quite sure how changing the default timeout fits in here. I don't
> see it mentioned in the issue or the PR. Am I missing something obvious?
