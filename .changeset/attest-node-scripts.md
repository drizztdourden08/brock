---
'@drizztdourden08/brock-build': patch
---

The attest steps run on Node instead of bash 4, so `build-macos` (bash 3.2) lists and bundles the release files too.
