---
name: stage-pr
description: >
  Spin up a preview environment for a PR so the user can manually validate
  behavior in a browser or terminal.
---

# Stage PR

## When to use

Trigger phrases: "stage this PR", "spin up a preview", "launch a codespace
for this PR", "preview this PR", "give me a URL to test this", "I need to
validate this fix".

## Workflow

### 1. Check for existing preview infrastructure

Look for:
- Codespace dev container config (`.devcontainer/`)
- Preview deployment config (Vercel, Netlify, Render, etc.)
- Docker Compose or similar local setup

### 2. GitHub Codespace (preferred)

Verify Codespaces support and bind the repository to the verified PR head SHA.
Create one `basicLinux32gb` Codespace at that SHA; pass repository and SHA
literally, never as shell source or mutable ref.

Before startup, verify trusted PR code is pinned to the head SHA and no
repository, user, or organization Codespaces secrets can be injected. Inspect
organization secret policies because secrets may be repository-scoped;
repository/user settings alone cannot prove absence. Do not claim global
disablement without policy evidence. If trust, credential scope, pre-start SHA
binding, or any secret policy is unverified or uninspectable, do not launch.
Use only an ephemeral read-only credential restricted to the bound repository.
Treat devcontainer lifecycle commands, features, and dotfiles as executable.

Before creation, load `acting-on-behalf`; verify its write preflight binds the
account, host, repository, and immutable head SHA to the authorized target,
including native-session bindings. Stop on mismatch or uncertainty. After
ambiguous creation, verify the outcome; retry only if proven unapplied and
unable to apply later.

For organization development-environment secret access policies, see [GitHub
Docs](https://docs.github.com/codespaces/managing-codespaces-for-your-organization/managing-development-environment-secrets-for-your-repository-or-organization).

After creation, read that Codespace's forwarded ports and report their URLs.

### 3. Local preview (fallback)

Never run PR-controlled code on the host. Local preview requires a disposable
sandbox isolated from host files/credentials, with no secret mounts or
repository writes; pin the verified SHA before startup. If any condition is
unverifiable, report staging unavailable.

If Codespaces are unavailable and these conditions are verified:

1. Check out the exact verified head SHA in the isolated sandbox.
2. Look for a dev server command (`npm run dev`, `make serve`, etc.).
3. Start it and report the local URL.

### 4. Report to user

Use `writing-voice` for the report, retaining the instructions needed to
validate and tear down the environment.

Provide:
- The preview URL (Codespace port or local)
- Instructions for what to validate
- How to tear down the environment when done

## Limitations

- If the repo has no dev container or preview infrastructure, report that
  staging is unavailable. Do not suggest running PR-controlled code on the
  host as a fallback.
- Codespace creation requires appropriate permissions and billing.

## Cleanup

Remind the user to delete the Codespace after validation.
