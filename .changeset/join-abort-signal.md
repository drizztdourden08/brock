---
'@drizztdourden08/brock-randomizer': patch
---

`joinFromForm` takes an optional `signal`. When it fires, the join ends with code `aborted` and the lobby connection closes, so a cancelled join can no longer finish late.
