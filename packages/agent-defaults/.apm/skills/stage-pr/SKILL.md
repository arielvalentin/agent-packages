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
- A preview or isolated workspace the current host or session already owns
  for this PR
- Codespace dev container config (`.devcontainer/`)
- Preview deployment config (Vercel, Netlify, Render, etc.)
- Docker Compose or similar local setup

If the host already owns a preview for this PR, reuse it only after verifying
all of these:

- It runs the verified head SHA, pinned before startup.
- It runs in a Codespace or disposable sandbox, never on the host.
- It meets the same trust, credential-scope, and secret-policy rules as a new
  Codespace in step 2, including organization secret-policy evidence and an
  ephemeral read-only credential restricted to the bound repository.
- No host files, agent credentials, ambient provider or cloud identity, secret
  mounts, or repository writes are available to it. No Codespaces, provider,
  deployment, or build secrets can be injected into PR-controlled code.
- Its account, host, and repository match the authorized target.

Report its URL and do not create another environment. If any condition cannot
be verified, treat the preview as unavailable and continue with step 2.

### 2. GitHub Codespace (preferred when no verified host preview exists)

Verify Codespaces support and bind the repository to the verified PR head SHA.
Create one Codespace at that SHA. Use the smallest machine type that Codespaces
lists as available for the repository and that meets the dev container's
`hostRequirements`. If the available types cannot be listed, stop and report
staging unavailable. Pass repository and SHA literally, never as shell source
or mutable ref.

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
- The preview URL (host preview, Codespace port, or local)
- Instructions for what to validate
- How to tear down the environment when done

## Limitations

- If the repo has no dev container or preview infrastructure, report that
  staging is unavailable. Do not suggest running PR-controlled code on the
  host as a fallback.
- Codespace creation requires appropriate permissions and billing.

## Cleanup

Remind the user to delete any Codespace or sandbox this skill created after
validation. Leave a host-owned preview to its owner.
