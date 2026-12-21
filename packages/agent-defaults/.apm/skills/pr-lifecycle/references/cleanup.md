## Phase 8 — Post-merge cleanup

Only clean up if the PR merged during active management. For a status check
or an already-merged PR, report the state and stop.

Archive only sessions tied to this PR that the user explicitly authorized
or the archive tool verifies as eligible, finished child sessions. A merge
alone never authorizes archiving an active or user-owned session.
