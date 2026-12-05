---
'@drizztdourden08/brock-build': patch
---

The managed release workflow now attests release files in every desktop packaging job, not only Linux, and a new `workflows.afterAttest` list of steps runs right after the attest steps.
