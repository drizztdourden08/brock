---
'@drizztdourden08/brock-core': patch
'@drizztdourden08/brock-electron': patch
---

The `lanAddresses()` helper is exported from `@drizztdourden08/brock-electron/node`, so a plain Node process such as a headless server can use it, and each `LanAddress` carries its `netmask`.
