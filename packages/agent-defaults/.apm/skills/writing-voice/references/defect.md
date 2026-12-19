# Defect reporting

- State observed and expected behavior, relevant versions, and supplied
  evidence. Say when reproduction is absent or unverified.
- Describe only supported impact. Separate verified defects from suspected
  causes; identify unknowns and evidence that could distinguish them.
- Do not invent reproduction steps, completed checks, or a confirmed fix.

## Example

The final span is missing after shutdown, though it should export before
shutdown returns. Exporter failure is only a hypothesis; logs and collector
receipt would help distinguish export failure from shutdown timing.
