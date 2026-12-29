---
"@drizztdourden08/brock-randomizer": minor
---

The version 2 lobby client can join a race whose Archipelago rooms are hosted by Archipelia. `joinPlayLobby` takes `archipelago: { version }` and sends it in the hello. The session hands on the room address, slot and password as `state.started`, later room changes as `state.room`, the progress of the generation as `state.progress` and a failed one as `state.generationFailure`.
