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

## Memoization

The caller states whether the operation requires authenticated identity.
The account is the authenticated account the runtime or session reports for
the target host, or `unauthenticated` when none is reported.

Cache each login per session, keyed by host and account. Record whether it is
verified or user-supplied. Reuse a cached value only for that same host and
account; resolve again when either changes. When authenticated identity is
required, ignore user-supplied entries.

## Resolution strategy

If no matching cached value exists:

1. Use an authenticated login that the runtime or session metadata explicitly
   reports for the target host and account.
2. Otherwise, read the authenticated account on the target host.

Accept the login only when `type` is `User` and the account is verified as
the requesting user's personal account, not a machine or service principal.
If sources disagree for the same host and account, stop and report the conflict.

## Output

Return the login as a plain string (no `@` prefix) with its provenance:
`verified` or `user-supplied`. The calling skill or agent formats the login
(e.g., prepending `@`).

## Error handling

If the lookup fails or the account cannot be verified and the caller requires
authenticated identity, return `unverified` and stop that operation.
Otherwise, use `writing-voice` to ask the user for their handle on that host. Label the answer as user-supplied,
not authenticated, and cache it under that host and the active account, or as
`unauthenticated` when none exists. Discard it when the account changes.
