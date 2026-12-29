---
'@drizztdourden08/brock-randomizer': minor
---

A desktop app can answer a lobby `ranges` build challenge without its own hashing code. Pass `hostBuildAnswer()` from `./renderer` as `answerBuild` to `joinPlayLobby`. The main process reads only program files inside the install folder. `createRandomizerMain` takes a `buildProof` option to narrow or extend them. Needs `@drizztdourden08/archipelia-lobby-protocol` 1.6.1.
