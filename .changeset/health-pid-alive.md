---
'@drizztdourden08/brock-electron': patch
---

The server health command checks that the process named in the health file is still alive, so a hard kill reads as unhealthy at once instead of after 30 seconds.
