---
'@drizztdourden08/brock-electron': patch
---

A copy unpacked from the portable zip keeps its data in a `data` folder beside the exe. Before, portable mode only looked beside Velopack's `Update.exe`, which the zip does not have. Copies without a `data` folder or a `.portable` marker are unchanged.
