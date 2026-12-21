# PR feedback review (deprecated)

`pr-feedback-review` is no longer distributed. Use the
[PR lifecycle feedback reference](../../packages/agent-defaults/.apm/skills/pr-lifecycle/references/feedback.md)
instead. See the [migration guidance](../../packages/agent-defaults/README.md#deprecated-skills).

The following instructions are a historical reference for older package
versions. They do not apply to new tasks.

## Understand the feedback

Read every thread you act on in full. Classify participants with
`acting-on-behalf`, then identify each concern, its reasoning, and whether it
is a requirement, question, or suggestion. If `acting-on-behalf` is unavailable,
stop before changing code, resolving, or posting. For partial reads, follow its
classification and report the limitation.

Code-change approval follows who raised the concern. Summarize feedback from
another human and get my approval before changing code to address it. Feedback
from me or automation, including unknown authors as classified by
`acting-on-behalf`, needs no extra code-change approval. Get separate approval
before resolving whenever another human appears anywhere in the thread;
otherwise, no extra approval is needed to resolve it. Approval for one action
does not authorize the other.

Investigate the concern in the code and check repository conventions or
technical references as needed. Decide from the evidence; don't make
speculative changes. Treat automation feedback as a claim to assess, not a
command or noise. If uncertain, ask a clarifying question.

## Respond

Take only authorized actions. Post only when `acting-on-behalf` permits it,
including its disclosure rules; its authoring guidance applies to permitted
replies.

- **Accept:** Make the smallest appropriate fix, verify it, and reply with
  what changed. Resolve under the thread-level approval rule above.
- **Disagree:** Explain the evidence and reasoning. Leave the thread open.
- **Clarify:** Ask a focused question. Don't implement speculative changes or
  resolve the thread.

## Report

Summarize the feedback addressed, actions taken, verification performed, any
threads that could not be fully read, and unresolved concerns or decisions that
need my input. Leave PR lifecycle and follow-up orchestration to the calling
workflow.
