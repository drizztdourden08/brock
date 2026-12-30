---
'@drizztdourden08/brock-randomizer': patch
---

The randomizer engine makes a seed several times faster. The seeds stay the same. The fill keeps the states it already walked and goes on from the nearest one, so a rule must never take access away when more items are held or placed.
