---
'@drizztdourden08/brock-thread': patch
---

The upgrade rebuilds the lockfile from the registry after the gate even when a gate step fails, so a red worktree left to fix no longer holds the localpkg paths.
