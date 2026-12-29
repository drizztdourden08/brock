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
| Types | `ArchipelagoSocket`, `OnlineHost`, `OnlineConnection`, `ReceivedItem`, `ScoutedLocation`, `ScoutedInput`, `SlotReading`, `ArchipelagoClient`, `DataPackageCache`, `NetworkStatus`, `RoomMessage`, `ProbeResult` and the Archipelago packet types. |
| `ARCHIPELAGO_PROTOCOL_VERSION` | The protocol version sent when the game gives none. |

A game gives an `ArchipelagoGame` as `RandomizerGame.archipelago`. The client is pure TypeScript and talks to the game only through `OnlineHost`.

## Archipelia

A game that joins Archipelia gives an `ArchipeliaGame` as `ArchipelagoGame.archipelia`: the apworld module name, the world version, the client identity, a `playerFile` builder and two optional hooks. `./archipelago` then carries the lobby client, the world export, the id lookups and the player YAML. `./renderer` carries the membership, watch, join and browse helpers.

The `./preload` subpath adds `window.api.randomizer`: a lobby socket (`open`, `send`, `close`, `onEvent`) and `saveArchipelagoFiles`. The main module registers the four channels behind it. An app that adds this module also lists `@drizztdourden08/archipelia-lobby-protocol` in its own package.json for the main bundle.

### Races (lobby protocol version 2)

The version 2 client sits beside the version 1 client and needs `@drizztdourden08/archipelia-lobby-protocol` 1.6.0. It runs `self` rooms. The Archipelago fields of a version 2 hello are not supported.

`openPlayLobby` sends `lobby.open` and answers with the lobby `code`, `joinToken` and `hostToken`, or with a typed failure. `joinPlayLobby` takes the server, the code or join token, the client, the display name, the game, the build code and, for the host, the `hostToken` and any `setupData` bytes. It returns a `PlaySession` with `state`, `subscribe`, `ended`, `setReady`, `report`, `host`, `leave` and `close`. A method that cannot act returns `false` and sends nothing.

The ports are all optional.

| Port | Effect |
|---|---|
| `createSocket` | Socket factory. The browser socket is the default. |
| `now` | Local clock. `Date.now` is the default. |
| `maxReconnects` | Attempts after a lost connection. |
| `identity` | Signs race reports and host tools. |
| `checkSetup` | Returns a problem when the app cannot play the shared setup. Ready stays blocked until the check passes. A setup with required facts stays blocked when this port is missing. |
| `answerBuild` | Answers a build challenge. Without it the capability is not offered. |

The app has a few duties of its own.

- Keep the identity key behind `createLobbyIdentity({ read, write })` in storage that is private to the user. A stored key that cannot be read raises an error and is left in place.
- Save `state.token` to resume the same place, and drop it when `state.forgetToken` is set.
- Start the game at `state.start.localAt`. It moves when a better clock sample arrives.
- Set `androidKey` only on a device that can return a key attestation chain.
