---
'@drizztdourden08/brock-build': patch
---

`brock i18n check` now checks the `tessera` namespace of an app against the installed Tessera. It fails on a key that names a group or string Tessera does not have, and on a placeholder Tessera does not fill for that string. The message names the file, the key and the expected names.
