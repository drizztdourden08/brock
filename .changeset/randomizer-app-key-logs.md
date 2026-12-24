---
'@drizztdourden08/brock-randomizer': patch
---

`englishText` is exported from `@drizztdourden08/brock-randomizer`. A key that only the app defines, such as the one a slot reading hands back for a refused world version, is now resolved by the app's text function instead of showing as a raw key in the refusal log line and the disconnect reason. The module's own keys still read in English there.
