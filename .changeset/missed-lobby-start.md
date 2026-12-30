---
'@drizztdourden08/brock-randomizer': patch
'@drizztdourden08/brock-core': patch
'@drizztdourden08/brock-react': patch
---

A lobby that starts its room while the profile is still being made is joined at once. The app used to stay on "Approved" until its next start. A refusal or a failed generation in that moment is kept as well, and selecting a profile no longer undoes a change written to it at the same time.
