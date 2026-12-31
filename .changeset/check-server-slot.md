---
'@drizztdourden08/brock-randomizer': minor
---

'Check server' in the profile form joins the room with the slot. It hands the slot data to the game's `ArchipelagoGame.slot` and shows the reason beside the button when the game or the room refuses.

An online profile no longer starts when the room or the game refuses the slot: `gateRandomizerBoot` returns the reason. A server that does not answer still lets the game start, and the session keeps trying.
