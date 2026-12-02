---
'@drizztdourden08/brock-electron': patch
---

`ctx.log` now also writes to `main-console.log`, so boot-time service errors reach the main log file even before the window opens.
