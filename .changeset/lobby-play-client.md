---
'@drizztdourden08/brock-randomizer': minor
---

The randomizer module has a client for version 2 of the Archipelia lobby protocol. `openPlayLobby` opens a race lobby. `joinPlayLobby` joins it with a shared clock, signed reports, a setup check, setup upload and the build challenge. `createLobbyIdentity` keeps the signing key. The version 1 client still offers only version 1. `LanServer.archipelagoVersion` is now optional: a race server on the network announces none, and it is not marked `compatible`.
