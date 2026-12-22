---
name: tech-research
description: >
  Gather source-based technical evidence for questions, options, designs,
  and recommendations without duplicating research across reviewers.
---

# Tech research

Use for technical fact-finding, option analysis, prior art, and evidence
gathering. Research is not a consensus exercise; the caller synthesizes results.

## Plan

Define the question, decision it supports, expected output, and constraints
such as repository, version, date range, and approved sources. Ask only when
the question or success condition is ambiguous. Don't expand the scope without
user approval. A caller may confirm only scope the user has already authorized.

Group questions by backend: the underlying host or API, credentials, and
rate-limit bucket, not the client used.

| Backend | Typical questions | Sources |
| --- | --- | --- |
| GitHub/repository | Code, issues, commits, prior art | Local search, GitHub MCP, `research` |
| Official documentation | Supported behavior and current guidance | Product documentation tools |
| Public web | Standards, upstream projects, comparisons | `research` agent, web search or fetch |
| Internal data | Production evidence or operational history | Source-specific tools |

## Gather evidence

- Use one researcher per backend. Run independent backends in parallel;
  query each backend sequentially. Don't repeat queries assigned to another
  researcher.
- Combine overlapping questions. Never duplicate same-source research for
  confidence or consensus, and don't use `consensus-panel` for fact-finding.
- Prefer primary sources. Cite the source URL, repository path, or query ID and
  state the fact it supports. Include versions or retrieval dates for
  time-sensitive evidence.
- Label claims based only on secondary sources and separate verified facts
  from inference.
- State uncertainty, conflicting evidence, access failures, and source limits.
- Bound each researcher's prompt to one backend and its questions. Prefer one
  well-scoped request; don't repeat queries or hide stale sources. Flag sources
  superseded or older than the question requires, with the version or date
  checked. State when freshness is not applicable. Don't make speculative
  searches without a stated question.

## Synthesize and return

The caller deduplicates results, reconciles conflicts by authority and
freshness, and recommends only when evidence supports it. Identify unanswered
questions without speculative extra searches. Report
the question, sources, findings, limitations, and any supported recommendation
without forcing headings.

Return short answers inline. Return design input or research results to the
caller. Save large or reusable findings at the requested path or in a
runtime-provided session directory outside the working tree. Return a path only
after a successful write; otherwise return the findings inline and explain why
they were not saved.

Don't dispatch specialists to act on findings or open an early PR for
research-only work. If the caller delegates follow-up work, pass these findings
and don't repeat covered queries unless additional evidence is requested.
