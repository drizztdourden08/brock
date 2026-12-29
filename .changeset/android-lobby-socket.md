---
"@drizztdourden08/brock-randomizer": minor
---

`createMainSocket` works on Android. The new `BrockLobbySocket` Capacitor plugin opens the lobby socket natively, without the `Origin` header that an Archipelia server refuses.
