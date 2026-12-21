## Phase 4 — Monitor CI

Check the latest PR against the target branch's protections and applicable
rulesets. Distinguish required checks from optional ones. Missing or
inaccessible results don't mean there are no requirements. If the commits or
target change, [refresh the PR](../SKILL.md#keep-the-pr-current) and recheck
the affected results.

- **Pending:** Use `watch-ci` if it covers the required checks. Otherwise
  poll every 30 seconds for up to 10 minutes. Report what's still pending.
- **Failed:** Inspect the job logs or producer's details. Fix only confirmed,
  in-scope problems behind required failures. Report optional failures,
  external outages and unclear causes separately.
- **Passing:** Continue with review. A green check summary alone doesn't
  establish merge readiness.

Read [review feedback](feedback.md#feedback-evidence) even when approval
or requested changes block merging. Route draft feedback to Phase 6 before
waiting for Copilot. For non-drafts, handle it in Phase 6 after the wait.

### Task-branch sync

When the task includes fixes, use a clean checkout of the open PR's source
repository and branch. Preserve existing changes. If the checkout is wrong
or dirty, find a clean one for that branch or ask the user. Sync with the
base when needed. Resolve only conflicts you understand within the task.
Validate and review the change. Follow `git-publishing-safety` before
publishing.

### Draft-only approval exception

If a required check is waiting or failing **only** for human approval,
don't wait for it or try to fix it before marking ready for review. Verify
the reason from the check output and trusted policy, not the check name.
Report the approval as a remaining merge requirement. Other required checks
still need to pass.

## Phase 5 — Wait for Copilot code review

Skip on user request or when repository guidance disables Copilot review.
For [drafts](draft-review.md), decide whether to request review first.
Check pending requests and submitted reviews. Poll every 30 seconds for up
to 10 minutes. Report a skip, timeout or failed read distinctly. None of
these satisfies a required review.

Count only a submitted review by `copilot-pull-request-reviewer[bot]` with
verified Bot/App metadata for the latest commit, in state `APPROVED`,
`COMMENTED` or `CHANGES_REQUESTED`. A pending or disappearing request,
dismissal or missing commit isn't coverage. Reassess older findings against
the current diff in [Phase 6](feedback.md).

## Reference: interpreting GitHub results

Use these details when reading raw results. Retrieve all pages. Keep the
same repository and PR throughout.

### Governing SHA

For branch policy, combine `branches/{base}/protection` and
`rules/branches/{base}`. A 404 alone doesn't prove no rules apply.
For checks, use the PR's current test merge when it has results, otherwise
the PR head. Never mix the two or treat unavailable results as absent.
To identify the test merge, `git/ref/pull/{number}/merge` points to a
commit with the current base and head as its two parents, in that order.
Read `commits/{sha}/check-runs?filter=all` and `commits/{sha}/status`.

### Required checks

When a required context is pinned to `app_id` or `integration_id`, the
check-run `app.id` must match. A same-named check from another producer does
not satisfy the requirement. A policy `app_id` or `integration_id` of `-1`,
or an omitted/unset producer restriction, allows any app; do not require a
literal ID match. A same-named legacy commit status cannot satisfy a
policy-pinned requirement unless its authoritative metadata proves that identity.

For check runs, keep the latest eligible attempt per name and producer.
Only completed conclusions `success`, `neutral`, and `skipped` pass.
The latest commit status per context must be `success`. If a context has
both a check and a status, both must pass.

For `github-actions`, read `actions/runs?head_sha={selected-sha}` and match
each run's `check_suite.id` to `check_suite_id`. Both the check run's
`head_sha` and the matched workflow run's `head_sha` must equal the selected
SHA. Count an Actions workflow-job check only when its event is eligible
for PR checks: `push`, `pull_request`, `pull_request_review`,
`pull_request_target`, `deployment`, or `deployment_status`; include
`dynamic` for GitHub-generated workflows such as CodeQL default setup; include
`merge_group` for merge-queue checks. `workflow_dispatch` is ineligible for
PR-required checks and must not supersede an eligible attempt. Do not
apply this event restriction to checks created by another GitHub App.
Unverifiable Actions provenance is unavailable, not passing.

### Requested reviewers

`GET /repos/{owner}/{repo}/pulls/{number}/requested_reviewers` returns
users and teams. Use the raw user IDs and logins for pending Copilot requests.
This filter only lists distinct user and team identities:

```bash
set -e -o pipefail
jq -r 'def no_control:
    (test("[[:cntrl:]]") | not);
    def valid_node_id:
      (.node_id | type) == "string" and (.node_id | length) > 0
      and (.node_id | no_control)
      and ((.node_id | gsub("^\\s+|\\s+$"; "")) == .node_id);
    if type != "object" or (.users | type) != "array" or (.teams | type) != "array"
    then error("invalid requested reviewers response")
    else
      ([.users[] |
        if type == "object" and valid_node_id and (.type | type) == "string"
          and (.type | length) > 0 and (.type | no_control)
          and ((.type | gsub("^\\s+|\\s+$"; "")) == .type)
        then ["user", .type, .node_id] | @json
        else error("invalid requested user") end]
       + [.teams[] |
        if type == "object" and valid_node_id
          and (.type == "enterprise" or .type == "organization")
        then ["team", .type, .node_id] | @json
        else error("invalid requested team") end])
      | .[]
    end' \
  | LC_ALL=C sort -u
```

### Submitted reviews

This filter selects Bot/App candidates on each page of
`GET /repos/{owner}/{repo}/pulls/{number}/reviews`. Apply the Phase 5
identity, state and commit checks to the results. A null commit ID is valid
response data but doesn't establish coverage.

```jq
def no_control: (test("[[:cntrl:]]") | not);
    def valid_review:
      type == "object"
      and (.id | type) == "number" and (.id | floor) == .id and .id > 0
      and has("commit_id")
      and (.commit_id == null
        or ((.commit_id | type) == "string"
          and (.commit_id | test("^[0-9a-fA-F]{40}([0-9a-fA-F]{24})?$"))))
      and (.state == "APPROVED" or .state == "CHANGES_REQUESTED"
        or .state == "COMMENTED" or .state == "DISMISSED" or .state == "PENDING")
      and has("user")
      and (if .user == null then true
        else (.user | type) == "object"
          and (.user.type | type) == "string" and (.user.type | length) > 0
          and (.user.type | no_control)
          and ((.user.type | gsub("^\\s+|\\s+$"; "")) == .user.type)
          and (.user.login | type) == "string" and (.user.login | length) > 0
          and (.user.login | no_control)
          and ((.user.login | gsub("^\\s+|\\s+$"; "")) == .user.login)
        end)
      and (if .performed_via_github_app == null then true
        else (.performed_via_github_app | type) == "object"
          and (.performed_via_github_app.id | type) == "number"
          and (.performed_via_github_app.id | floor) == .performed_via_github_app.id
          and .performed_via_github_app.id > 0
        end);
    if type != "array" then error("invalid reviews response")
    else [.[] |
      if valid_review then
        select(.user != null
          and (.user.type == "Bot" or .performed_via_github_app != null))
        | {id, commit_id, state, user, performed_via_github_app}
      else error("invalid review record")
      end]
    end
```
