---
'@drizztdourden08/brock-msu': minor
---

Decoded tracks now stay under a byte budget, and long tracks stream on touch hosts. Importing a pack holds one unpacked entry at a time.

Upgrading: `readMsulPack` now returns `walkFiles`, which hands each file to a callback, in place of the `files` array. `unzip` takes an `onEntry` callback and returns the entry count.
