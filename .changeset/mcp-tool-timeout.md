---
'@drizztdourden08/brock-mcp': minor
---

An app tool can set `timeoutMs` to run longer than the default limit, from 1 s to 10 minutes. The main process, the window and the helper all honour it, and `call.signal` aborts when the limit passes.
