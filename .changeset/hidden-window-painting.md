---
'@drizztdourden08/brock-electron': patch
---

A hidden launch no longer copies every finished frame into the main process. Nothing read those copies, and they could make the main process swing by gigabytes. The page still draws at full speed, and screenshots still show the whole current page.
