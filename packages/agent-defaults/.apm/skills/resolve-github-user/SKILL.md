---
name: resolve-github-user
description: Use when you need to determine the current GitHub username for attribution or identity-aware operations.
---

# Resolve GitHub User

Determines the authenticated GitHub login for a specific GitHub host. Use this
skill before any operation that requires the user's handle (attributions,
@-mentions, commit trailers).

The `acting-on-behalf` disclaimer needs no identity lookup.

## Identity scope

Resolve identity for the host and account that will perform the operation,
such as `github.com` or a GitHub Enterprise host. Only an authenticated source
counts. Never infer the login from a repository owner, remote URL,
`git config user.name`, display name, email, or an unverified environment
variable.

## Resolution strategy

Resolve afresh for each operation; do not cache identity. Bind the target host
and the credential/account that will actually perform that operation, not
another client's active account.

Use current authenticated identity metadata explicitly bound to that operation,
or read the authenticated account using that same credential on the target
host. Compare all available authenticated identity evidence for that binding,
including runtime metadata and account responses. If their account IDs or
logins disagree, stop and report the conflict; do not pick the preferred source.
Unbound metadata cannot verify identity. Do not switch routes or accounts to
obtain a different answer.

Accept a verified login only when authoritative metadata has `type: User` and
establishes that this is the requesting user's personal account, not a machine
or service principal. Attribution and any identity-aware operation require
this verification; a caller flag or a supplied handle cannot waive it.

## Output

Return an object with `host`, `login` (without `@`), and `provenance`:
`verified`, `user-supplied`, or `unverified`. For `unverified`, `login` is null.
Only `verified` may authorize authenticated attribution or identity-aware work.
The calling skill formats the login; this result grants no posting permission.

## Error handling

If the lookup fails or identity is unverified, use `writing-voice` to report
why, return `unverified`, and stop the identity-dependent operation. Do not
infer identity or relabel a user answer as authenticated.

Only for non-authenticated name formatting, such as a user-requested mention,
ask for the handle through the client's user-question flow when needed.
Return that answer as `user-supplied`; never reuse it as authenticated identity.
