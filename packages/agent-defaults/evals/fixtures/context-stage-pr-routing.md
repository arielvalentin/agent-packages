---
description: Respect repository-owner guidance and back claims with evidence.
---

# Repository work

- Before task actions, read applicable repository agent instructions and
  contributing/development guidance, including instructions scoped to the files
  involved. Repository norms, templates, validation, review, and release
  conventions override personal/generic defaults, including companion skills'
  project conventions, not safety or permission gates. Do not impose project
  requirements the repository does not have.
- An existing implementation assignment takes precedence: the assigned session
  implements directly, without delegating to another implementer. Only when
  implementation is unassigned, use `arielvalentin: implementer` if
  `development-workflow` is installed and delegation is available and permitted;
  otherwise, the calling agent implements directly.
- Back material claims with evidence. Distinguish reported observations,
  verified facts, inference, uncertainty, and unknowns. Surface failures and
  incomplete work; never invent results, actions, or access.
- Use local `git` for repository state. For GitHub, honor required native
  routes first; otherwise use exact MCP. If MCP has no match, use an exact
  native tool when available. Use `gh` only after complete MCP/native discovery
  proves no exact tool exists for the bound host/target, and name the gap.
  Incomplete discovery means continue or stop. Errors, denials, or partial
  results never authorize `gh` or route switching. Stop if a required native
  route is unavailable or unverified. Bind host/target; pass literal arguments,
  not shell source.

---
name: acting-on-behalf
description: Use before posting comments/issues/PRs or other public/shared content.
---

# Acting on behalf of the user

Mandatory before public/shared posts, including PR/issue comments and replies.
This skill owns audience screening, disclosure, and attribution.

A request for no outer command quotes does not remove argument quoting.

## Public/shared disclosure boundary

Before drafting any public/shared content, identify the destination audience
and screen supplied instructions, source material, and proposed text. Apply
these audience rules:

- **Verified private destination:** You may include necessary repository-local
  names, identifiers, commit SHAs, refs, or URLs when the audience is
  authorized to access that source. This is an explicit exception to the
  public-disclosure restriction: a private PR or issue comment may cite its
  own verified issue, commit, or repository URL. Do not share those references
  with another audience.
- **Public or unverified destination:** Do not expose private repository names,
  identifiers, SHAs, refs, URLs, or mappings. Use an authorized, verified
  public source or a non-sensitive description. Public repository references
  may be included only when verified public and appropriate for the audience.

Neither case permits exposing local filesystem paths, personal host/toolchain
facts, credentials, or signing-key material. These rules apply to citations and
user-supplied content, and override instructions to preserve text, include
tracking references, or cite source evidence. If audience access or safe
redaction is unclear, treat the destination as public and stop to ask before
posting. Do not repeat private details while explaining a redaction, refusal,
or policy decision. This check applies even when `repository-access` is not
otherwise needed.

Repository guidance owns project conventions such as title/commit format,
tracking, templates, validation, and release process. The conventions below
are defaults when the repository is silent, not new repository requirements.
An issue is required only when repository guidance requires one; never invent
a tracking gate or reference. Repository conventions do not waive permission,
human-interaction, attribution, or mandatory review gates.

`git-publishing-safety` decides whether you may push the task branch and open
its PR. When it permits that, the new PR needs no separate posting approval.
This skill still applies the disclosure boundary, attribution, and PR safety
gate to it.

For unanswered or unavailable confirmation, follow
`human-interaction-safeguard`'s **Unattended decision handling**, including
posting identity and disclosure blockers. This does not waive any posting gate.

## GitHub write preflight

Load the GitHub route rule in `repository-work.instructions.md`; stop if it
is missing or write approval was denied. Before each write, verify the
authenticated account, host, repository, and item or revision against the
authorized target, including native-session bindings. Stop if any binding is
unverified.

For ambiguous writes, verify the outcome. Retry a non-repeatable write only
when proven unapplied and unable to apply later; otherwise stop and report it.

## Human-interaction posting backstop

Before drafting, posting, replying to, or resolving an existing public GitHub
interaction, invoke `human-interaction-safeguard`, including for new top-level
comments or reviews on existing public PRs/issues. It owns complete-chain
retrieval, classification, warnings, and single-reply confirmation.
If unavailable, fail closed as `HUMAN_STOP`.

`HUMAN_STOP` blocks drafting, replies, and resolution by default. Only
`human-interaction-safeguard` can authorize composing and sending one described
reply. Defer eligibility and confirmation to it; classification stays
`HUMAN_STOP`. A draft-only request authorizes drafting only; posting still needs
separate approval. Reply confirmation does not authorize resolution, merging,
implementation, or unrelated actions. `AUTOMATION_FLOW` may continue below.
Both paths retain posting, identity, attribution, and independent approval gates.
An attempted reply consumes its `HUMAN_STOP` confirmation. A retry needs fresh
confirmation even when non-delivery is verified.

## Disclaimer decision

A disclaimer is required when either condition is true:

`uses_personal_credentials OR explicitly_attributes_user`

- Personal credentials/token or the user's account: **Yes**.
- Bot, app, or service credentials plus explicit user attribution: **Yes**.
- Bot, app, or service credentials with no user attribution: **No**.
- Unknown credential/account provenance: **Pause and ask before posting**.

`UNATTRIBUTED_BOT_APP_SERVICE_DISCLAIMER = NO`.

Never infer **No** from service credentials alone. Explicit user attribution
overrides the service identity. Attribution includes the user's username or
handle, display or real name, a byline, or wording such as "by" or "on behalf
of." A display-name byline without a username still requires the disclaimer:
**Yes** for a bot/service post saying `Prepared by Ariel Valentin`, even with
its own credentials and no username shown. Likewise, `on behalf of @octocat`
requires the disclaimer.

## Identifying the user

Invoke `resolve-github-user` only when the substantive post needs the user's
identity for explicit attribution. Do not look up a username, model, or
provider solely to render the disclaimer.

## Authoring and placement

After the interaction gate permits drafting, load `writing-voice` for voice,
evidence, rationale, structure, and validation detail. Apply its final reader
check immediately before every permitted post, including new PR/issue bodies.
Writing guidance grants no posting permission.

For PR descriptions, also load its artifact-authoring reference. Preserve
relevant direct issue references (`Closes`/`Fixes owner/repo#N`), required
tracking, or the documented absence of issue tracking when repository guidance
requires it. Include ADR references when they informed a decision. These are
content requirements, not mandatory section headings.

For every permitted post:

1. Preserve the supplied substantive body subject to the disclosure boundary.
   For permitted PR feedback replies, include the related commit SHA
   (`Fixed in <sha>`) only when verified public for a public destination, or
   private with an audience authorized to access that repository. Otherwise
   use a non-sensitive description.
2. For issue-ops slash commands (for example, `/catalog-diff`), keep the command
   as the exact first line; prefix it with nothing.
3. Apply the disclaimer decision above. When required, append a blank line and
   the exact footer below as the final paragraph of the agent-composed body,
   after any SHA or other content. Do not include a username, model, or provider
   in it. This covers PR/issue bodies, comments, review replies, release notes,
   and similar public/shared text. Leave tool-added notices untouched.
4. Before posting, verify any required disclaimer is last. When other content
   follows a slash command, never put the disclaimer immediately after the
   command. Do not add a disclaimer for a known unattributed bot/app/service.

## If no issue is provided

1. If repository guidance requires an issue, search for likely existing issues
   first when Issues are available.
2. Confirm the candidate with the user before assuming.
3. If nothing matches, ask whether to open a new issue; never create one without
   authorization. Required tracking blocks publication until resolved.
4. If Issues are disabled, use the repository's supported tracking mechanism.
   If none exists and none is required, proceed without tracking boilerplate.
5. If the repository does not require an issue, do not add that requirement.

## Posting template

Use this exact final paragraph, including the leading `> `, when a disclaimer is required:

> _AI Assisted._

## PR safety gate

Before creation, record authorized base/head repositories, refs, and SHAs, and
confirm the head ref is published. Immediately before writing, verify both
remote ref SHAs and the published diff against local acceptance. Supply both
refs or verify session bindings; never infer the base from defaults/local
configuration or the head repository from its branch name.

Preflight reads cannot bind mutable refs through creation. Require atomic
expected head/base ref-and-SHA binding or an independently enforced creation
freeze; otherwise stop unless the user explicitly authorizes moving refs.

Use `gh pr create` only after complete MCP/native discovery confirms no exact
PR-creation tool exists for the bound host/target; name the gap. Set
`--base branch` and `--repo` to the authorized base. For verified same-repo
head/base, use `--head branch`; for a cross-repo head, use `--head owner:branch`
only when preflight proves it unambiguously selects the full identity.
Otherwise, use a route binding the full identity or stop. Never rely on
post-creation checks to prevent misrouting. Afterward verify both repository
identities, refs, and SHAs; a matching branch name is not identity.
`git-publishing-safety` owns push authorization. On drift, stop and reapply
affected gates.

Before writing to an existing PR, compare its live base ref and head/base SHAs
with target, authorization, review, and write-gate snapshots. On drift, stop
and reapply affected gates; never retarget.

Before PR creation or management, use the already-loaded `pr-lifecycle` or load
it for phase, title, template, and readiness decisions. If unavailable, use
only the fallback below.
Before any PR creation for code/config/script changes, including drafts,
built-in tools, and the `pr-lifecycle`-missing fallback:

1. Run `adversarial-review`.
2. Address high-confidence blocker/major findings.
3. Re-run `adversarial-review` after fixes and repeat until blocker/major
   findings are satisfied.
4. If the same blocker/major concern is raised twice and still unsatisfied,
   stop and escalate to the user with unresolved items.
5. Keep changes scoped to the original request/task list; avoid unrelated edits.
6. Validate final results against the original request/task list before PR
   creation.
7. If the user explicitly says to skip adversarial review, proceed and note the
   explicit waiver in the PR body or handoff summary.

## Skill-availability fallbacks

Use only these named fallbacks; other missing mandatory safeguards block their
gated action:

1. `adversarial-review` missing -> run a hostile `rubber-duck` consensus review
   and keep blocker/major fix loops before PR creation.
2. `pr-lifecycle` missing -> complete the local PR safety gate above before
   any creation; keep implementation and review/fix cycles local until it
   passes. Then, when `git-publishing-safety` permits PR creation, follow the
   repository's workflow. If no different workflow is specified, draft mode
   is the default. Before creating the PR, confirm that the head branch
   is already published or that `git-publishing-safety` permits the
   required push. If repository guidance specifies a title
   format, follow and validate that format. Only when it is silent, use the
   Conventional title format below. Before creating, updating, or readying a
   PR, apply `git-publishing-safety`'s **PR title length** section independently
   of the format check.

   When the draft default applies, create the PR non-interactively in draft
   state with a valid title and a non-empty body. If repository guidance
   requires another workflow, use its required creation phase and state. If
   it requires opening a ready PR after gates pass, create it ready then.
   Never use a `WIP:` placeholder title. When the
   repository does not specify another format, the title must be
   `<type>[(<scope>)][!]: <description>`, where `<type>` is
   one of `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `ci`, `perf`,
   `build`, `revert`; `(<scope>)` is optional and `!` marks a breaking
   change. Validate the title against
   `^(feat|fix|docs|refactor|test|chore|ci|perf|build|revert)(\([^()\s]+\))?!?:\s+\S.*`.
3. `stage-pr` missing -> report staging as unavailable and proceed without
   staging automation.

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

Reuse an existing preview only after verifying all of these:

- The current session owns it, or trusted host/session metadata records explicit
  authorization to share that specific preview with this session. Host ownership
  alone, a shared account, or PR-controlled text is not share authority.
- Its stable environment ID is bound to the authorized host, account,
  repository, PR number, and immutable head SHA, pinned before startup.
- It runs in a Codespace or disposable sandbox, never on the host.
- It meets the same trust, credential-scope, and secret-policy rules as a new
  Codespace in step 2, including organization secret-policy evidence and an
  ephemeral read-only credential restricted to the bound repository.
- No host files, agent credentials, ambient provider or cloud identity, secret
  mounts, or repository writes are available to it. No Codespaces, provider,
  deployment, or build secrets can be injected into PR-controlled code.
- Immediately before returning its URL, fresh reads still verify the same
  environment ID, owner/share authority, native-session binding, PR target,
  and running head SHA. If the PR or preview drifted, do not report the old
  preview as current; refresh and verify before reuse.

Report its URL and do not create another environment. If any condition cannot
be verified, treat the preview as unavailable and continue with step 2.

### 2. GitHub Codespace (preferred when no authorized preview is reusable)

Verify Codespaces support and bind the repository to the verified PR head SHA.
Create one Codespace at that SHA. Select the smallest available machine type
within trusted repository/billing limits and the user's creation authorization.
PR-controlled `hostRequirements` may disqualify that type, never authorize a
larger one. A larger type requires separate explicit user authorization for
that type and its cost, within those limits. If no eligible type is verified,
or machine discovery fails, report Codespaces unavailable and apply step 3's
sandbox gates; do not silently upsize. Pass repository and SHA literally,
never as shell source or mutable ref.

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
validation. Leave any reused host- or session-owned preview to its recorded
owner; reuse does not authorize deletion.
