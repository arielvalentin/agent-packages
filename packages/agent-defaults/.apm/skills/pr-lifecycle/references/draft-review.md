# Draft decision flow

Wait for Copilot review while the PR stays a draft, subject to Phase 5's
skip rules. Request it only as step 2 permits. Never mark it ready to request,
trigger, or speed up Copilot review, or enter Phase 7 while it remains a draft.
Apply the [human hand-back gate](feedback.md#human-hand-back) before continuing
past feedback from another human.

1. **Check and classify.** After [task-branch sync](readiness.md#task-branch-sync), apply the
   [draft-only approval exception](readiness.md#draft-only-approval-exception)
   before Phase 4 waits, fixes, or blocked-state exits. Verified approval-only
   checks still block merge. If another required check cannot pass while draft,
   report the blocker and stop; do not mark ready to trigger the check. Once
   the draft check gate passes, retrieve and classify all Phase 6 feedback;
   process actionable feedback through Phase 6 before waiting for review.
2. **Draft Copilot review: decide whether to request.** If an outcome exists
   for the current head/base/base-name tuple, proceed to the transition
   decision. Otherwise apply
   [Phase 5](readiness.md#phase-5--wait-for-copilot-code-review)'s entry
   checks and skip rules before the request decision or timer. A valid skip
   skips both request and wait; record the skip. Verify all submitted review
   pages and the complete requested-reviewer set; stop if either is incomplete
   or invalid. For request history, inspect raw requested user entries and
   timeline `requested_reviewer` entries. On those surfaces GitHub can use the
   `Bot` login `Copilot` for the actor whose submitted reviews use
   `copilot-pull-request-reviewer[bot]`. Count either exact login with
   authoritative Bot metadata, or a verified match to that Bot's actor ID.
   Do not use the request login to validate a submitted review.
   If Copilot already reviewed the current head, do not request again.
   If Copilot is pending or cannot be ruled out in the pending set, only wait.

   An initial request requires no Copilot review on any commit and no earlier
   Copilot request in the fully retrieved PR timeline's `review_requested`
   events or continuation state. If any earlier request could have been for
   Copilot but its actor cannot be verified, treat the history as unverifiable.
   A request to create, shepherd, or get review on this PR authorizes one
   initial request. A merge-only request does not authorize one.
   A mark-ready-only request, status-only monitoring, or a
   standalone wait does not authorize one. Treat
   a new request after a prior Copilot request or earlier-head review, or with
   unverifiable request history, as a re-request. Follow
   [Phase 6](feedback.md#phase-6--process-review-feedback): re-request only
   with explicit user authorization or a repository requirement verified under
   [Existing PR write authority](../SKILL.md#existing-pr-write-authority).
   If no request is permitted, still run the bounded wait for an independently
   requested review and record the coverage or timeout.
3. **Bind, wait, and route.** In every non-skipped path without a recorded
   outcome, run the bounded wait. If step 2 permits a request, first apply
   `human-interaction-safeguard` and `acting-on-behalf`'s GitHub write
   preflight. Bind the exact host, repository, PR number, and current head SHA;
   verify the open draft and its Phase 4 tuple again before writing.
   Use an exact MCP/native Copilot-review request tool if available after
   complete discovery. Otherwise name the gap and use `gh pr edit <number>
   --repo <host/owner/repo> --add-reviewer "@copilot"`. Record the request
   time and result. If it failed, was unsupported, or is unverified, report
   it without retrying blindly; still run the bounded wait and record any
   timeout.

   Use the same Phase 5 10-minute wait, review filters, identity checks, and
   current-head coverage rules. The entry and final rereads must show the PR
   still open and draft with unchanged head/base
   SHAs and base name; on drift, return to Phase 4. Send actionable findings
   to Phase 6 under its interaction safeguards.
4. **Resume after feedback.** Stop on pending clarification, another pending
   user response, or a required permitted reply that has not been sent. After
   a push, rerun Phase 4. After completed processing without a push,
   continue to the draft review if no outcome is recorded for the
   current head/base/base-name tuple, or to the transition decision below if it is.
   Do not repeat Phase 4 or 6 on unchanged evidence in this no-push path.
   Record handled findings and their feedback state to avoid duplicate
   replies, resolutions, or fixes. Count each draft feedback iteration toward
   Phase 7's 10-iteration limit; at the limit, report unresolved items and stop.
5. **Decide on the transition separately.** Require the draft check gate to
   pass, a current-head review, bounded timeout, or valid skip recorded for
   this Phase 4 tuple, and no remaining actionable finding, unresolved
   clarification, or required permitted reply. Then transition only when
   authorized by the user or repository guidance under
   [Existing PR write authority](../SKILL.md#existing-pr-write-authority).
   An explicit request to merge the identified draft also authorizes this
   prerequisite transition, not a bypass of either gate. An explicit request
   to mark the identified draft ready authorizes only that transition, not
   merging or bypassing gates. Without authority,
   report the draft review outcome and draft blocker, then stop. Read the
   [existing-draft transition snapshots](readiness.md#existing-draft-transition-snapshots)
   before taking them; they are not Phase 7 readiness snapshots. If they
   cannot bind the write to the verified tuple, leave the PR as a draft,
   report, and stop. After marking ready, verify the transition and discard
   all earlier readiness evidence.
   Stop for a mark-ready-only request. For an authorized continuation,
   restart Phases 4–6 and require Phase 7 before any merge.
   Only a fresh non-draft Phase 5 review read can count a draft-era Copilot
   review whose `commit_id` still matches the head. It needs no new request.
   A draft timeout does not carry over.
