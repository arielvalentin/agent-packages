---
name: pr-feedback-review
description: >
  Structured protocol for reviewing, researching, and responding to PR review
  comments — whether implementing fixes or rebutting invalid concerns.
---

# PR Feedback Review

Use when addressing PR feedback, whether implementing fixes or rebutting
concerns. Before posting a reply, load `human-interaction-safeguard` for
complete-chain retrieval, classification, and behavior. If unavailable, fail
closed as `HUMAN_STOP` for replies.

## When to Use

- User asks to "address PR feedback", "respond to review comments", "handle
  PR reviews", or "resolve PR threads"
- Calling agent handles an existing-PR iteration
- Any request to review and act on PR comment threads

## Protocol

### Step 1: Read, Classify, and Understand

Read review comments and threads on the PR. For each concern:
- Identify the **specific concern** (correctness, style, performance, security,
  design, docs, etc.)
- Note whether it's a blocking request, suggestion, or question
- Understand the reviewer's reasoning — not just what they said, but *why*

Do not skim or assume. Incomplete retrieval limits what can be concluded.

### Step 2: Route Human Replies

Continue research, implementation, and private drafting without this gate.
Before posting, classify the complete chain: any `HUMAN_STOP` item taints the whole chain.
Follow `human-interaction-safeguard` for single-reply confirmation
before posting a reply. Incomplete retrieval cannot be overridden; never split a chain.
Reply confirmation does not authorize resolution, merging, or unrelated actions.
Use `writing-voice` for drafts and private summaries.

### Step 3: Research Permitted Feedback

For each concern, investigate:

- Read the code in question and surrounding context
- Check language/framework documentation and conventions
- Look at existing patterns in the repo (`AGENTS.md`, style guides, prior art)
- Consult relevant specs, RFCs, or official docs when the concern is about
  correctness or best practices
- Form your own informed conclusion about whether the feedback is valid

### Step 4: Decide and Act on Permitted Feedback

Choose one, subject to the user's requested scope, available evidence, and
all remaining permission and posting gates:

#### Accept — the feedback is valid

1. Implement the fix (surgical change, don't over-correct)
2. Commit with a clear message referencing the concern
3. After submitting the fix, reply in each addressed thread with its verified
   fixing commit SHA, subject to the human-reply confirmation and
   `acting-on-behalf`'s disclosure boundary. If the SHA cannot be shared,
   describe the fix without a private identifier.
4. Resolve the thread only when separately authorized.

#### Rebut — the feedback is incorrect or misguided

1. Draft a respectful, evidence-based rebuttal
2. Include at least one of:
   - Link to official documentation
   - Link to language/framework spec
   - Code example showing why the current approach is correct
   - Reference to an existing repo convention or `AGENTS.md` rule
3. Reply to the comment with your rebuttal
4. **Do NOT resolve the thread** — let the reviewer decide

#### Clarify — the comment is ambiguous or needs discussion

1. Reply with a specific clarifying question
2. Do NOT resolve the thread
3. Do NOT implement speculative changes

### Step 5: Verify

After all comments are addressed:

1. Run the relevant test/lint/build commands to verify nothing broke
2. Resume `pr-lifecycle` Phase 4 if changes were pushed
3. Summarize actions taken:
   - Human comments routed to the user (no automated action)
   - Comments accepted (with disclosure-safe commit references)
   - Comments rebutted (with evidence cited)
   - Comments needing clarification (questions asked)

## Rules

- **Always load `acting-on-behalf`** before posting any permitted reply; if
  unavailable or disclosure is unresolved, do not post.
- **Never blindly apply** suggestions — use judgement backed by evidence
- **Never ignore** valid concerns — if you're unsure, lean toward
  accepting
- **One commit per logical fix** when addressing multiple comments (don't lump
  unrelated fixes)
- **Keep fixes scoped** to what the reviewer asked — don't refactor adjacent code
- **Be respectful** in rebuttals — disagree with evidence, not attitude
