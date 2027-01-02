---
'@drizztdourden08/brock-msu': patch
---

Changing the music no longer stops the game on phones. MSU-1 and opuz files are decoded and rebuilt in slices of 4 ms with room for frames between them, and a long MSU-1 file with an address plays from it without being read through the native bridge.
