# Artifact authoring

Apply the shared writing guidance to prose without changing schemas or adding
unrequested commentary. Keep required slash commands on the first line.

## PR descriptions

- Lead with the problem and value, then show supported before/after behavior.
  For maintenance changes, state the supported benefit without inventing a
  user-visible improvement.
- Link relevant issues without repeating their investigation or paraphrasing
  the diff. Include only context needed to understand the change.
- Preserve repository templates, comments, checkboxes, and required answers.
  Without a template, use the shortest complete structure; add no routine
  headings or canned sections.

## Validation

- Briefly report routine outcomes; omit passing test, lint, or CI inventories
  already covered by existing checks unless requested or required by a template.
- Include material nonstandard evidence and procedures reviewers need for new
  manual or exploratory checks.
- State failed, incomplete, or unverified checks and relevant risks. Do not
  claim work was done when it was not.
- Limit reporting noise, not validation work; retain requested detail and
  handoff evidence.

For policy or configuration changes, explain behavior and relevant safeguards.
Include size or section mappings only when useful.
