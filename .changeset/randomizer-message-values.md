---
'@drizztdourden08/brock-randomizer': patch
---

Hint notices pass their `{status}` value, and the unsupported version error no longer passes an `items` value its text does not use. Both broke the typecheck of an app that types its message keys.
