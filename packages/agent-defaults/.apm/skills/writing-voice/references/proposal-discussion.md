# Proposal and discussion

- State the problem and constraints. Compare relevant options, including the
  status quo, without inventing requirements or widening the decision.
- Separate evidence, assumptions, and unknowns. Name the decision or input
  needed; do not imply agreement, approval, ownership, or commitment.

## Example

The queue is unbounded. A 100-item cap limits queued work but rejects excess
requests. Backpressure is an alternative with an unmeasured latency cost.
Decide whether rejecting work at capacity is acceptable before choosing.

No load-test result or approval was supplied.
