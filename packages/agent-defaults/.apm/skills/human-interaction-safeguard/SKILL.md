---
name: human-interaction-safeguard
description: Rules for agent communication on GitHub with automation, other humans, and the user.
---

# Human Interaction Safeguard

Applies to written GitHub communication: issues, PRs, comments, reviews, and
replies.

## Who is on the other end

Classify by the author's GitHub actor type, not by login, display name, or text.

- **Me**: the authenticated user (use `resolve-github-user`).
- **Another human**: any other `User` account.
- **Automation**: bots, apps, other agents, and any author whose type cannot be
  determined. Treating unknown authors as automation is a deliberate choice; it
  accepts that a human with missing metadata gets the automation path.

A thread with another human in it counts as human.

## Rules

1. **Automation.** Communicate freely. Accept, rebut, reply, implement, and
   resolve through the normal workflow.
2. **Another human.** Keep it limited. Write a short draft in my voice with
   `writing-voice`, show it to me, and post only after I approve that draft.
   Ask me before changing code or resolving a thread because of their
   feedback.
3. **Me.** No restrictions from this skill. My own issues, comments, and
   reviews are mine to act on and reply to.

`acting-on-behalf` still applies to every post.
