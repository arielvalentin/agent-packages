# Draft decision flow

Keep the PR in draft during CI and Copilot review. Never mark it ready just
to trigger either. Apply the [approval exception](readiness.md#draft-only-approval-exception)
before waiting on or fixing checks. Address [review feedback](feedback.md)
before waiting for Copilot.

## Copilot review

Follow [Phase 5](readiness.md#phase-5--wait-for-copilot-code-review).
A skip covers both the request and the wait. Don't request a review if
Copilot already reviewed the latest commit or might still be pending.

- **Initial request:** When asked to create, shepherd or get review on this
  PR, request Copilot review once while still in draft. First verify no
  Copilot review on any commit and no prior request in the complete
  `review_requested` timeline or saved task state. Status, standalone wait,
  mark-ready-only and merge-only requests don't authorize this.
- **Re-request:** After a previous request or review, ask again only if the
  user or repository calls for it. A timeout or push doesn't reset the
  request history. If that history is unclear, don't request automatically.

For pending users and timeline `requested_reviewer` entries, recognize the
verified Bot by actor ID or exact Bot login `Copilot` or
`copilot-pull-request-reviewer[bot]`. Only the latter login can establish
completed review under Phase 5.

Apply `acting-on-behalf` before requesting. Report an unsuccessful or
uncertain request without repeating it. Use the bounded wait even if you
couldn't request review. Route findings to Phase 6.

## Mark ready

When [in scope](../SKILL.md#scope), mark the open draft ready once draft
checks pass, you've considered the feedback and Phase 5 ends in a current
review, skip or timeout. [Update the title and description](../SKILL.md#keep-the-pr-current)
first. Verify the transition. Stop for a mark-ready-only request.

For continued management, recheck CI and reviews on the non-draft PR.
A review that still covers the latest commit needs no new request. A draft
timeout doesn't carry over. Apply [Phase 7](feedback.md#phase-7--merge-when-ready)
before merging.
