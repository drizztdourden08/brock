---
'@drizztdourden08/brock-msu': patch
---

Decoded tracks now stay under a byte budget and long tracks stream on touch hosts. Importing a pack holds one unpacked entry at a time, and `readMsulPack` returns `walkFiles` in place of `files`.
