<!-- @layer docs @kind doc -->
# @drizztdourden08/brock-randomizer

A seeded item randomizer core with no game in it. The game supplies its world (regions, locations,
items, rule nodes, helpers) and a few hooks. This package supplies the engine.

Install it with `brock add randomizer`. Today it ships one subpath.

## `./world`

| Folder | Holds |
|---|---|
| `types` | `WorldKeys`, `World`, `RuleNode`, `CollectionState`, `HelperDefinition`, fill and game types. All generic over `WorldKeys`. |
| `rng` | `createRng`, `hashSeed`, `mulberry32`. The draw order is part of the contract: a seed gives one placement. |
| `util` | `itemAt`, a checked list read. |
| `io` | `isOptionsSnapshot` and `isStoredPlacement`, with the schema names passed in. |
| `rules`, `state`, `fill`, `generate`, `define` | Rule compile, collection state, restrictive fill, the attempt loop and the declarative game definition. |

The `worldSchema` of a world definition is a version tag the game owns, such as `'rotp-world-v1'`. Bump it when locations, items or regions change so placements stored from an older world are recognized.

`createWorldKit<K>()` returns the rule builders, the rule combinators, `always`, `never` and `mainFill` bound to your world keys, so `kit.has('sword')` is checked against `K['holding']` with no type argument.

A rule may only open things. The fill goes on from states it already walked, so holding or placing more items must never close a region or a location. An `if` rule is safe when its condition reads an option or a seed value. It may also ask what is held or where an item was placed, as long as the first branch asks for no more than the second: "four keys if the big key is here, else five" only opens.

Licence notes are in `NOTICE.md` and `LICENSE-world`.

## `./tracker`

| Export | Holds |
|---|---|
| Types | `TrackerProvider`, `TrackerInput`, `TrackerReading`, `TrackerCounts`, `LocationStatus`, `TrackerAssumption`, `TrackerGrouping`, `VanillaPlacement`, `DefTrackerExtras`, `TrackerFile`. |
| `TRACKER_SCHEMA` | The schema tag of the marks file, `tracker-v1`. |

A game gives a `TrackerProvider` as `RandomizerGame.tracker`. Brock reads one status per location from it: checked, available or blocked.

An `InventorySlot` lists the levels of an item in `tiers`. `tierLabels` names them in the same order: the held level then shows its name without a number. A level without a name shows `label` and its number, and a missing item shows `label`.

## `./archipelago`

| Export | Holds |
|---|---|
| Types | `ArchipelagoSocket`, `OnlineHost`, `OnlineConnection`, `ReceivedItem`, `ScoutedLocation`, `ScoutedInput`, `SlotReading`, `ArchipelagoClient`, `DataPackageCache`, `NetworkStatus`, `RoomMessage`, `ProbeResult`, `ProbeSlot` and the Archipelago packet types. |
| `ARCHIPELAGO_PROTOCOL_VERSION` | The protocol version sent when the game gives none. |

A game gives an `ArchipelagoGame` as `RandomizerGame.archipelago`. The client is pure TypeScript and talks to the game only through `OnlineHost`.

'Check server' in the profile form joins the room with the slot name and the password, and hands the slot data to `ArchipelagoGame.slot`. A game refuses with `{ kind: 'version', message }`, and the form shows that message beside the button. So `slot` only reads: it runs before a session exists. The check joins as a tracker without items, so the room does not count it as a player. Without a slot name it only asks whether the server answers and has the game.

The start of an online profile asks the same question. A room or a game that refuses the slot stops the start, and `gateRandomizerBoot` returns the reason in `detail`. A server that does not answer does not stop it, because the session keeps trying to connect.

`probeServer` does the same for a game's own code: give it `game` and a `ProbeSlot` as `slot`.

## Archipelia

A game that joins Archipelia gives an `ArchipeliaGame` as `ArchipelagoGame.archipelia`: the apworld module name, the world version, the client identity, a `playerFile` builder and four optional hooks. `./archipelago` then carries the lobby client, the world export, the id lookups and the player YAML. `./renderer` carries the membership, watch, join and browse helpers.

The `./preload` subpath adds `window.api.randomizer`: a lobby socket (`open`, `send`, `close`, `onEvent`) and `saveArchipelagoFiles`. The main module registers the four channels behind it. An app that adds this module also lists `@drizztdourden08/archipelia-lobby-protocol` in its own package.json for the main bundle.

The profile form, the lobby search and a resumed lobby open their socket with `createMainSocket`. An app that has its own lobby socket gives it as `ArchipeliaGame.lobbySocketFor`. It gets the lobby code, or `null` when there is none (the search, and a lobby picked from the list), and returns a `CreateSocket`.

```ts
archipelia: { ...rest, lobbySocketFor: (code) => (url) => openOwnSocket(url, code) },
```

When the lobby server cannot be reached, the form says so in its own words. `ArchipeliaGame.unreachableText` gives another sentence, for example the reason why the app's socket closed. It gets the server address. With `null` the form keeps its own words.

### Races (lobby protocol version 2)

The version 2 client sits beside the version 1 client and needs `@drizztdourden08/archipelia-lobby-protocol` 1.7.0. It runs `self` rooms, the `game` rooms of a `together` lobby and the `archipelago` rooms of a race. The worlds and slots of a `together` lobby with an Archipelago room are not supported; use the version 1 client for those.

`openPlayLobby` sends `lobby.open` and answers with the lobby `code`, `joinToken` and `hostToken`, or with a typed failure. `joinPlayLobby` takes the server, the code or join token, the client, the display name, the game, the build code and, for the host, the `hostToken` and any `setupData` bytes. It returns a `PlaySession` with `state`, `subscribe`, `ended`, `setReady`, `report`, `host`, `table`, `relay`, `seek`, `live`, `pictures`, `leave` and `close`. A method that cannot act returns `false` and sends nothing.

The ports are all optional.

| Port | Effect |
|---|---|
| `createSocket` | Socket factory. The browser socket is the default. A desktop app passes `createMainSocket`. |
| `now` | Local clock. `Date.now` is the default. |
| `maxReconnects` | Attempts after a lost connection. |
| `identity` | Signs race reports and host tools. |
| `checkSetup` | Returns a problem when the app cannot play the shared setup. Ready stays blocked until the check passes. A setup with required facts stays blocked when this port is missing. |
| `answerBuild` | Answers a build challenge. Without it the capability is not offered. A desktop app can pass `hostBuildAnswer()`. |

The app has a few duties of its own.

- Keep the identity key behind `createLobbyIdentity({ read, write })` in storage that is private to the user. A stored key that cannot be read raises an error and is left in place.
- Save `state.token` to resume the same place, and drop it when `state.forgetToken` is set.
- Start the game at `state.start.localAt`. It moves when a better clock sample arrives.
- Set `androidKey` only on a device that can return a key attestation chain.

### Races in Archipelago rooms

Archipelia makes the rooms of a race opened with `room: 'archipelago'`. Pass `archipelago: { version }` to `joinPlayLobby`; the server refuses a player without it or with another version than its own. After the host begins the race, these fields of `state` change, each with an event.

| Field | Event | Holds |
|---|---|---|
| `progress` | `progress` | The phase, step and fraction while the rooms are made. |
| `started` | `started` | The seed, the engine, `room` with the address and the password if there is one, and `slots` with the name of this player's slot. |
| `room` | `room` | `hosting` or `stopped`, and the address. |
| `generationFailure` | `generation-failed` | The stage and the message when no room was made. |

`started` arrives before `race-start` and again after a reconnect, so connect to the room only when its address changes. All four are cleared when the lobby opens again. The server reads the checks and the finish from the room.

### Playing together and hide and seek

The app lists what it uses in `capabilities`. None of these is declared by default.

| Capability | Effect |
|---|---|
| `events.v1` | The shared event table of the lobby. |
| `relay.v1` | Messages passed to one player or to every other player. |
| `live.v1` | Small frames sent many times a second. |
| `picture.v1` | Small pictures. |
| `rounds.v1`, `place.secret.v1`, `seek.v1` | Hide and seek. A seek lobby lists all three. |

A seek lobby opens with play `seek`, room `self` and the setup option `placeMode`, which is `seal` or `commit`.

Two more setup options apply to a sealed round.

- `hiderMoves` lets a hider seal a new place while the seekers search. It is off by default.
- `findRange` is the largest difference in `x` and in `y` that still counts as a find. The place must match too. Without it, the places must be equal.

The session has five groups of tools.

- `table.append(kind, body)` adds an event. `table.setKeeper({ keeper, kinds })` is for the host. The host keeps every kind of event at first, so it calls `table.setKeeper` before other players can add events. A player who adds an event of a kept kind gets the problem `not-keeper`.
- `relay.send(data, to)` sends bytes to one player, or to every other player without `to`.
- `seek.begin` and `seek.end` are for the host. A hider uses `seek.seal({ place, x, y, done })` in a sealed round, or `seek.commit` and `seek.reveal` in a commitment round, and answers a claim with `seek.answer({ seeker, found })`. A seeker claims with `seek.found({ hider, place, x, y })`. The app keeps the salt. The client stores no secret.
- `live.send(data, place)` sends a frame. With a `place`, it reaches only the players in that place.
- `pictures.send({ mime, data, width, height })` sends a PNG, JPEG or WebP picture.

The state holds what the server sent.

- `round` is the running round and `roundResults` is the last finished one.
- `foundPlaces` holds the places this player found in a sealed round.
- `table` holds the keeper, the owned kinds and the events in the order of their numbers. `ready` says that the replay of the kept events has ended.

A relayed message arrives as a `relay` event, a frame as a `live` event and a picture as a `picture` event. None of them is kept in the state.

A relayed message is at most 48 KB. A player sends at most 32 KB a second, with a burst of one full message. `relay.send` returns `false` over that budget, since the server drops such a message without an answer. A frame is at most 512 bytes, 30 a second. A picture is at most 20 KB, ten a second. Their tools return `false` over these limits too. A place is at most 256 characters, a salt 16 to 128 characters, an event kind 64 characters and an event body 16 KB of JSON.

Hiding ends early once the last seal of every hider had `done` set. A seeker claims at most once every 2 seconds. The server answers a faster claim with the problem `too-soon`, and the app can claim again after that time. During a round, a player changes the `place` of its live frames at most once every 2 seconds. The server drops the frames that name a new place sooner.

`table.append` returns `false` while disconnected. The app sends the event again if it is not in the table after the resume.

### Sockets on desktop

An Archipelia server refuses a socket that carries an `Origin` header, and the browser socket always sends one. `createMainSocket` from `./renderer` opens the socket in the main process, without that header. Pass it to both calls.

```ts
const opened = await openPlayLobby(config, { createSocket: createMainSocket });
const session = joinPlayLobby(joinConfig, { createSocket: createMainSocket });
```

It needs the `./preload` subpath. Without a host, such as in a browser, it falls back to the browser socket.

### Sockets on Android

A WebView sends an `Origin` header too. On Android `createMainSocket` opens the socket with the `BrockLobbySocket` Capacitor plugin that ships in this package (`android/`), so the same call works and the app needs no code. `cap sync`, which `<app> mobile build` runs, puts the plugin in the app's Gradle project.

- A `wss://` address works as is. Android refuses a `ws://` address, such as a server on the local network, until the app allows cleartext traffic in its manifest or its network security config.
- Reloading the page or closing the app closes its sockets.

### Build proof on desktop

A lobby can ask a build to prove itself with byte ranges of its program files. `hostBuildAnswer` from `./renderer` answers that challenge in the main process, so the app has no hashing code of its own.

```ts
const session = joinPlayLobby(config, { identity, answerBuild: hostBuildAnswer() });
```

It returns `undefined` when there is no host, such as in a browser, and then the capability is not offered. It answers only the `ranges` method.

The server chooses the file names and ranges, so the main process treats them as hostile.

- File names are relative to the install folder. That is the folder that holds `resources`, or `Contents` on macOS.
- By default the program files are everything under `resources`, `locales`, `Frameworks` and `MacOS`, the executable, and top level `.asar`, `.bin`, `.dat`, `.dll`, `.dylib`, `.exe`, `.node`, `.pak` and `.so` files.
- Absolute paths, drive letters, UNC paths, `..`, control characters, data streams and links that lead outside the install folder are refused. The user data folder is never read.
- A challenge holds at most 16 ranges of at most 1 MiB each. A range past the end of its file fails.
- One refused range fails the whole answer. The session then reports the `build-failed` problem.
- An unpackaged development run has no build proof. It is always refused.

An app narrows or extends the program files with the main module options. `file` is the real path inside the install folder, with forward slashes.

```ts
createRandomizerMain({
  buildProof: {
    allows: (file, isProgramFile) => isProgramFile && !file.startsWith('resources/mods/'),
    maxTotalBytes: 4_194_304,
  },
});
```
