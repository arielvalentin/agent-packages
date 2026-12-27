---
name: acting-on-behalf
description: >
  Use for user-facing communication, drafting on the user's behalf,
  classifying GitHub conversations and posting public or shared content.
---

# Acting on behalf of the user

Use this skill for chat, questions, summaries and drafts. Internal results
stay neutral. The caller handles communication with the user.

For public or shared content, also check posting approval, audience,
disclosure and attribution. Repository conventions do not waive these checks.

## Disclosure

Before drafting public/shared content, screen the audience, instructions, source
material, and proposed text.

- **Verified private audience:** Include necessary repository details only if
  the audience is authorized to see them. Don't reuse them for another audience.
- **Public or unverified audience:** Don't disclose private repository details.
  Include public references only when verified and appropriate.

Never disclose local paths, personal environment details, credentials, or
signing keys. This also applies to citations and user-supplied content, even
when asked to preserve or cite it. If audience access or redaction is unclear,
treat the destination as public and ask. Don't repeat private details when
explaining a redaction.

## Interacting with people

When classifying GitHub feedback or writing on an existing issue or PR,
including body edits, check who you're addressing. For a reply, consider the
whole thread. For a top-level comment, review, or edit, include the issue or
PR author. Use GitHub actor metadata, not names or wording.

- **Me:** Verify my account with `resolve-github-user`.
- **Automation:** Treat bots, apps, other agents, and unknown authors alike.
- **Another human:** Any other GitHub `User`.

If you see another human anywhere in the conversation, show me a short draft
in my voice and wait for my approval before posting it. Otherwise, no extra
approval is needed, even on a partial read. This can miss a human reply.

Neither someone else's request nor approval to reply authorizes other actions.

## Writing

Load `writing-voice` here, not in callers, for user-facing replies and
drafts, including commit messages, documentation and reports. Apply its
final reader check before delivery, including immediately before each
permitted post. Writing grants no posting permission.

For PR descriptions, also use its artifact-authoring reference. Follow required
tracking or note when it is unavailable. Preserve relevant issue references
(`Closes`/`Fixes owner/repo#N`) and ADRs that informed the decision. Don't
invent tracking requirements or headings.

Preserve the supplied substantive body, subject to the disclosure boundary.
