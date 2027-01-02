# @drizztdourden08/brock-randomizer

## 0.137.2

### Patch Changes

- Updated dependencies [ee86ea5]
  - @drizztdourden08/brock-react@0.137.2
  - @drizztdourden08/brock-core@0.137.2
  - @drizztdourden08/brock-electron@0.137.2

## 0.137.1

### Patch Changes

- @drizztdourden08/brock-core@0.137.1
- @drizztdourden08/brock-electron@0.137.1
- @drizztdourden08/brock-react@0.137.1

## 0.137.0

### Minor Changes

- 9cd2031: 'Check server' in the profile form joins the room with the slot. It hands the slot data to the game's `ArchipelagoGame.slot` and shows the reason beside the button when the game or the room refuses.

  An online profile no longer starts when the room or the game refuses the slot: `gateRandomizerBoot` returns the reason. A server that does not answer still lets the game start, and the session keeps trying.

### Patch Changes

- @drizztdourden08/brock-core@0.137.0
- @drizztdourden08/brock-electron@0.137.0
- @drizztdourden08/brock-react@0.137.0

## 0.136.0

### Patch Changes

- Updated dependencies [2953b01]
  - @drizztdourden08/brock-core@0.136.0
  - @drizztdourden08/brock-electron@0.136.0
  - @drizztdourden08/brock-react@0.136.0

## 0.135.1

### Patch Changes

- 0c644dc: A lobby that starts its room while the profile is still being made is joined at once. The app used to stay on "Approved" until its next start. A refusal or a failed generation in that moment is kept as well, and selecting a profile no longer undoes a change written to it at the same time.
- Updated dependencies [c523811]
- Updated dependencies [0c644dc]
  - @drizztdourden08/brock-electron@0.135.1
  - @drizztdourden08/brock-core@0.135.1
  - @drizztdourden08/brock-react@0.135.1

## 0.135.0

### Minor Changes

- f9ad019: An app can give its own lobby socket to the Archipelia form with `ArchipeliaGame.lobbySocketFor`, and its own sentence for a server that was not reached with `ArchipeliaGame.unreachableText`.

### Patch Changes

- Updated dependencies [8dcbbe1]
  - @drizztdourden08/brock-react@0.135.0
  - @drizztdourden08/brock-core@0.135.0
  - @drizztdourden08/brock-electron@0.135.0

## 0.134.3

### Patch Changes

- @drizztdourden08/brock-core@0.134.3
- @drizztdourden08/brock-electron@0.134.3
- @drizztdourden08/brock-react@0.134.3

## 0.134.2

### Patch Changes

- 9c3932c: The randomizer engine makes a seed several times faster. The seeds stay the same. The fill keeps the states it already walked and goes on from the nearest one, so a rule must never take access away when more items are held or placed.
  - @drizztdourden08/brock-core@0.134.2
  - @drizztdourden08/brock-electron@0.134.2
  - @drizztdourden08/brock-react@0.134.2

## 0.134.1

### Patch Changes

- Updated dependencies [cd9ca8d]
  - @drizztdourden08/brock-electron@0.134.1
  - @drizztdourden08/brock-react@0.134.1
  - @drizztdourden08/brock-core@0.134.1

## 0.134.0

### Minor Changes

- 731cec7: The version 2 lobby client can join a race whose Archipelago rooms are hosted by Archipelia. `joinPlayLobby` takes `archipelago: { version }` and sends it in the hello. The session hands on the room address, slot and password as `state.started`, later room changes as `state.room`, the progress of the generation as `state.progress` and a failed one as `state.generationFailure`.

### Patch Changes

- @drizztdourden08/brock-core@0.134.0
- @drizztdourden08/brock-electron@0.134.0
- @drizztdourden08/brock-react@0.134.0

## 0.133.0

### Minor Changes

- 89b0371: The lobby client supports the shared event table, relayed messages, live frames, pictures and hide and seek rounds with secret places.

### Patch Changes

- @drizztdourden08/brock-core@0.133.0
- @drizztdourden08/brock-electron@0.133.0
- @drizztdourden08/brock-react@0.133.0

## 0.132.0

### Minor Changes

- 6116277: `createMainSocket` works on Android. The new `BrockLobbySocket` Capacitor plugin opens the lobby socket natively, without the `Origin` header that an Archipelia server refuses.

### Patch Changes

- @drizztdourden08/brock-core@0.132.0
- @drizztdourden08/brock-electron@0.132.0
- @drizztdourden08/brock-react@0.132.0

## 0.131.1

### Patch Changes

- 7699f9d: The race lobby client type checks in an app whose message keys are typed. The README names `createMainSocket` as the socket a desktop app passes to a race.
  - @drizztdourden08/brock-core@0.131.1
  - @drizztdourden08/brock-electron@0.131.1
  - @drizztdourden08/brock-react@0.131.1

## 0.131.0

### Minor Changes

- 84b40d6: A desktop app can answer a lobby `ranges` build challenge without its own hashing code. Pass `hostBuildAnswer()` from `./renderer` as `answerBuild` to `joinPlayLobby`. The main process reads only program files inside the install folder. `createRandomizerMain` takes a `buildProof` option to narrow or extend them. Needs `@drizztdourden08/archipelia-lobby-protocol` 1.6.1.

### Patch Changes

- @drizztdourden08/brock-core@0.131.0
- @drizztdourden08/brock-electron@0.131.0
- @drizztdourden08/brock-react@0.131.0

## 0.130.1

### Patch Changes

- @drizztdourden08/brock-core@0.130.1
- @drizztdourden08/brock-electron@0.130.1
- @drizztdourden08/brock-react@0.130.1

## 0.130.0

### Minor Changes

- c502608: The randomizer module has a client for version 2 of the Archipelia lobby protocol. `openPlayLobby` opens a race lobby. `joinPlayLobby` joins it with a shared clock, signed reports, a setup check, setup upload and the build challenge. `createLobbyIdentity` keeps the signing key. The version 1 client still offers only version 1. `LanServer.archipelagoVersion` is now optional: a race server on the network announces none, and it is not marked `compatible`.

### Patch Changes

- @drizztdourden08/brock-core@0.130.0
- @drizztdourden08/brock-electron@0.130.0
- @drizztdourden08/brock-react@0.130.0

## 0.129.0

### Minor Changes

- 94c8e45: An inventory slot can name each level of its item: give `tierLabels` in the order of `tiers`. The caption, the tooltip and the image text then show that name without the number.

### Patch Changes

- 50d388c: The Checks and Inventory widgets now show their Pop out button when the game registers after the app starts. A module whose widget options change after start calls the new `refreshWidgets()`.
- 56df093: Hint notices pass their `{status}` value, and the unsupported version error no longer passes an `items` value its text does not use. Both broke the typecheck of an app that types its message keys.
- 2c0860b: Streamer mode now hides other players' names in the player lists, the recent activity and the log.
- 05e56cc: In the tracker inventory, items you do not have yet are now dimmed, every picture is the same size, and the slots line up in a grid that uses the full width.
- Updated dependencies [50d388c]
- Updated dependencies [055ce78]
- Updated dependencies [61c9a4f]
  - @drizztdourden08/brock-react@0.129.0
  - @drizztdourden08/brock-core@0.129.0
  - @drizztdourden08/brock-electron@0.129.0

## 0.128.0

### Patch Changes

- Updated dependencies [07f34e0]
- Updated dependencies [6713aa5]
- Updated dependencies [4103bab]
- Updated dependencies [fe92e8d]
- Updated dependencies [b5baec0]
  - @drizztdourden08/brock-core@0.128.0
  - @drizztdourden08/brock-electron@0.128.0
  - @drizztdourden08/brock-react@0.128.0

## 0.127.2

### Patch Changes

- 774b0cc: Streamer mode: an app calls `setRandomizerStreamerMode(true)` to hide the seed, server address and port, slot name, lobby name and lobby code on the randomizer screens. Log lines are masked on screen only.
  - @drizztdourden08/brock-core@0.127.2
  - @drizztdourden08/brock-electron@0.127.2
  - @drizztdourden08/brock-react@0.127.2

## 0.127.1

### Patch Changes

- 72725e2: `joinFromForm` takes an optional `signal`. When it fires, the join ends with code `aborted` and the lobby connection closes, so a cancelled join can no longer finish late.
- ebf7e3a: The last literal texts are message keys, and widget prefs accept message refs: game-info (prefs._, widget.title), input (page._.keywords, rumble._, controller.fact.guid, stick.axis_), mcp (boot.answers), port-kit (mobile.widgets) and randomizer (page._.keywords, export._, lobby.code.placeholder).
- Updated dependencies [ebf7e3a]
- Updated dependencies [b9ca782]
  - @drizztdourden08/brock-react@0.127.1
  - @drizztdourden08/brock-electron@0.127.1
  - @drizztdourden08/brock-core@0.127.1

## 0.127.0

### Minor Changes

- 80cdbb5: Online notices now carry message keys next to their English sentence, so an app can translate them. `OnlineNotice.lines` holds one `NoticeText` per sentence: the `message`, the `tones` of its coloured values, and `nested` for values that are messages themselves (the hint status). `partsOfNotice(notice, text)` turns a notice into coloured parts in the app's language. Chat, unknown server lines and a DeathLink cause that opens with the player's name have no line. The check toasts draw the lines. English reads as before.

  Upgrading: `OnlineNotice` has a required `lines`, and `text` and `parts` stay for one release. `ConnectionUpdate.error` is a `Text` or a list of them, and so is what `fail` takes. `SlotReading` of kind `version` may give its `message` as a `Text`. The `reason` of a `disconnected` client event is a `Text`, so resolve it before you store it as a string. The new keys in the `randomizer` namespace are `notice.own-check`, `notice.item-received`, `notice.item-sent`, `notice.other-found`, `notice.other-sent`, `notice.joined-playing`, `notice.joined`, `notice.left`, `notice.own-goal`, `notice.goal`, `notice.released`, `notice.collected`, `notice.hint`, `notice.hint-entrance`, `notice.hint-status.found`, `notice.hint-status.not-found`, `notice.hint-status.unspecified`, `notice.hint-status.no-priority`, `notice.hint-status.avoid`, `notice.hint-status.priority`, `notice.connection.reconnected`, `notice.connection.connected`, `notice.connection.lost`, `notice.connection.retrying`, `notice.connection.ended`, `notice.connection.closed`, `notice.refused.no-player`, `notice.refused.other-game`, `notice.refused.old-client`, `notice.refused.password`, `notice.refused.settings`, `notice.refused.code`, `notice.refused.plain`, `notice.refused.no-scouts`, `notice.refused.slot-data`, `notice.refused.no-data-package`, `notice.refused.other-room`, `notice.death.sent`, `notice.death.took-you`, `notice.death.while-down`, `notice.death.cause`, `notice.death.cause-while-down`, `notice.death.told-while-down`, `notice.many.received-from`, `notice.many.received`, `notice.many.sent-to`, `notice.many.sent`, `notice.many.own-checks`, `notice.many.other-checks`, `notice.many.hints`, `notice.many.connections`, `notice.many.joins`, `notice.many.goals`, `notice.many.releases`, `notice.many.deaths`, `notice.many.chats`.

- 712148b: The randomizer's other user-facing sentences are message keys now, so an app can translate them: the address and slot name checks, the server check, lobby failures, the join form, saving the Archipelago files and its folder dialog, the review values, the spoiler view, the sprite badge and why a run cannot start. A name the server did not give (a player, an item or a location) is translated in the check toasts. English reads as before. The module has a new `Provider`, which hands the app's text function to the connection wizard check.

  Upgrading: these fields and returns are a `Text` or a `Message`, so resolve them with the app's text function, or `englishText` from `@drizztdourden08/brock-randomizer`, before you treat them as strings: `serverAddressError`, `slotNameError`, `ProbeResult.reason`, `LobbyProblem.message`, the `patch` of the online connection, and why a run is blocked. `DeathLinkNotice` of kind `received` or `dropped` has an optional `sourceText`, and `NameTables` has `playerText`, `itemText` and `locationText`. `SaveArchipelagoFilesRequest` takes an optional `title`, and `ArchipelagoPlayerFile.notice` may be a `Text`. The new keys in the `randomizer` namespace are `address.no-host`, `address.port-range`, `slot-name.edge-space`, `slot-name.too-long`, `slot-name.characters`, `slot-name.missing`, `slot-name.invalid`, `online.no-profile`, `probe.no-url`, `probe.invalid-url`, `probe.timed-out`, `probe.closed`, `probe.no-game`, `lobby.failure.closed-early`, `lobby.failure.connection-failed`, `lobby.failure.connection-lost`, `lobby.failure.invalid-code`, `lobby.failure.timed-out`, `lobby.failure.game-not-allowed`, `lobby.failure.world-too-large`, `lobby.failure.yaml-too-large`, `lobby.failure.upload-too-large`, `lobby.failure.not-stored`, `lobby.error.untrusted-app`, `lobby.error.not-found`, `lobby.error.closed`, `lobby.error.locked`, `lobby.error.full`, `lobby.error.refused`, `lobby.error.name-taken`, `lobby.error.seat-taken`, `lobby.error.game-not-allowed`, `lobby.error.not-listed`, `lobby.error.no-builds-index`, `lobby.error.unreachable`, `lobby.error.too-many-tries`, `lobby.error.unsupported-version` (its `items` value lists the versions for `{items, list}`), `lobby.error.no-version`, `lobby.error.no-bundled-build`, `lobby.error.host-name`, `files.saved`, `files.not-saved`, `files.no-package`, `files.dialog-title`, `spoiler.no-placement`, `options.pick-sprite`, `boot.no-archipelago`, `boot.no-server`, `boot.no-session`, `boot.no-seed`, `boot.not-prepared`, `name.player`, `name.item`, `name.location`, `name.server` and `name.someone`.

### Patch Changes

- 2d52325: `englishText` is exported from `@drizztdourden08/brock-randomizer`. A key that only the app defines, such as the one a slot reading hands back for a refused world version, is now resolved by the app's text function instead of showing as a raw key in the refusal log line and the disconnect reason. The module's own keys still read in English there.
- 5a07531: The remaining literal interface texts now come from the message catalogs, with the same English text. New keys in `display`: ratio.detected, ratio.calculated, ratio.calculatedCapped, ratio.width and ratio.height. New keys in `brock-shell`: number.min, number.max and number.range. New key in `brock-app`: bugReport.contact.placeholder. New keys in `brock-main`: boot.interface, boot.stuck, boot.processGone, boot.notLoaded, boot.interfaceFailed, folder.title, folder.question, folder.allow, folder.deny and storage.export.pickFolder. New keys in `tools`: install.looking, install.needsFfmpeg, install.oneTime, install.fetching, install.get and install.retry. The randomizer save dialog falls back to the existing files.dialog-title key.
- Updated dependencies [5e95406]
- Updated dependencies [6ec1295]
- Updated dependencies [5a07531]
- Updated dependencies [fd5cb78]
- Updated dependencies [8b852fe]
  - @drizztdourden08/brock-react@0.127.0
  - @drizztdourden08/brock-electron@0.127.0
  - @drizztdourden08/brock-core@0.127.0

## 0.126.0

### Patch Changes

- Updated dependencies [5ad1408]
  - @drizztdourden08/brock-react@0.126.0
  - @drizztdourden08/brock-core@0.126.0
  - @drizztdourden08/brock-electron@0.126.0

## 0.125.0

### Patch Changes

- Updated dependencies [c01e569]
  - @drizztdourden08/brock-react@0.125.0
  - @drizztdourden08/brock-core@0.125.0
  - @drizztdourden08/brock-electron@0.125.0

## 0.124.14

### Patch Changes

- Updated dependencies [474d42e]
  - @drizztdourden08/brock-electron@0.124.14
  - @drizztdourden08/brock-core@0.124.14
  - @drizztdourden08/brock-react@0.124.14

## 0.124.13

### Patch Changes

- Updated dependencies [e61e84d]
  - @drizztdourden08/brock-electron@0.124.13
  - @drizztdourden08/brock-core@0.124.13
  - @drizztdourden08/brock-react@0.124.13

## 0.124.12

### Patch Changes

- Updated dependencies [e5776a0]
  - @drizztdourden08/brock-core@0.124.12
  - @drizztdourden08/brock-electron@0.124.12
  - @drizztdourden08/brock-react@0.124.12

## 0.124.11

### Patch Changes

- Updated dependencies [79d1b3d]
  - @drizztdourden08/brock-electron@0.124.11
  - @drizztdourden08/brock-core@0.124.11
  - @drizztdourden08/brock-react@0.124.11

## 0.124.10

### Patch Changes

- @drizztdourden08/brock-core@0.124.10
- @drizztdourden08/brock-electron@0.124.10
- @drizztdourden08/brock-react@0.124.10

## 0.124.9

### Patch Changes

- @drizztdourden08/brock-core@0.124.9
- @drizztdourden08/brock-electron@0.124.9
- @drizztdourden08/brock-react@0.124.9

## 0.124.8

### Patch Changes

- @drizztdourden08/brock-core@0.124.8
- @drizztdourden08/brock-electron@0.124.8
- @drizztdourden08/brock-react@0.124.8

## 0.124.7

### Patch Changes

- Updated dependencies [550b4e6]
  - @drizztdourden08/brock-react@0.124.7
  - @drizztdourden08/brock-core@0.124.7
  - @drizztdourden08/brock-electron@0.124.7

## 0.124.6

### Patch Changes

- @drizztdourden08/brock-core@0.124.6
- @drizztdourden08/brock-electron@0.124.6
- @drizztdourden08/brock-react@0.124.6

## 0.124.5

### Patch Changes

- Updated dependencies [9e43a5c]
  - @drizztdourden08/brock-electron@0.124.5
  - @drizztdourden08/brock-core@0.124.5
  - @drizztdourden08/brock-react@0.124.5

## 0.124.4

### Patch Changes

- @drizztdourden08/brock-core@0.124.4
- @drizztdourden08/brock-electron@0.124.4
- @drizztdourden08/brock-react@0.124.4

## 0.124.3

### Patch Changes

- c0c29fe: Every package is now MIT licensed, with an MIT LICENSE file at the repo root.
- bd10fd1: A build that ships its world proof (the apworld's `.sigstore.json`) says hello with its signed client id, so a strict lobby admits a signed release.
- Updated dependencies [c0c29fe]
  - @drizztdourden08/brock-core@0.124.3
  - @drizztdourden08/brock-electron@0.124.3
  - @drizztdourden08/brock-react@0.124.3

## 0.124.2

### Patch Changes

- c89e011: A randomizer join now sends the world proof. It loads the Sigstore bundle beside the bundled apworld (`archipelago/<ap>/<module>.apworld.sigstore.json`) and passes it, so strict lobbies accept the game. A build without the file joins with no proof, as before.
  - @drizztdourden08/brock-core@0.124.2
  - @drizztdourden08/brock-electron@0.124.2
  - @drizztdourden08/brock-react@0.124.2

## 0.124.1

### Patch Changes

- Updated dependencies [519b414]
  - @drizztdourden08/brock-electron@0.124.1
  - @drizztdourden08/brock-core@0.124.1
  - @drizztdourden08/brock-react@0.124.1

## 0.124.0

### Patch Changes

- @drizztdourden08/brock-core@0.124.0
- @drizztdourden08/brock-electron@0.124.0
- @drizztdourden08/brock-react@0.124.0

## 0.123.0

### Minor Changes

- 6610b88: The randomizer module has its own `randomizer` translation namespace. Option tab, option label, hint, description and choice labels, the options aside label, run panel titles, the missing art notice, tracker badges, assumptions and facet labels, the Archipelago start check, and the page, bucket, mode and widget labels are all `Text` and are resolved where they are drawn. `ChecksWidgetViews` and the inventory slot take an optional `label`. `ProfileModeDef.label` is a `Text`. The Archipelago world export stays English: `ApOptionDef.displayName` and `description` take `Text` and are written as plain strings.
- 4eb231d: The Report a bug palette action, the randomizer wizard steps and their option sub-steps, the activity kind labels, the Checks view, the Run activity card and the Logs view take a `Text`, so apps can translate them. A profile wizard step's `label`, `description`, `summary` and `subSteps` labels are `Text` (`ProfileWizardSubStep` is exported), and `placeWizardSteps` takes a `text` resolver as its third argument. `TrackerGrouping.label` and `description`, and `RandomizerLabels.kinds`, are `Text`.
- 2237d1c: The randomizer module's remaining visible English text takes `Text` and lives in `locales/en/randomizer.json`: the run view, the network view and pill, the lobby setup, the profile tab facts, the wizard step, the connection fields and the extra pages empty message. The facts and row helpers of the profile tab take a trailing `text` resolver, `RandomizerLabels.counters` is `Record<string, Text>`, and `LiveMeta.empty` accepts a `Text`.

### Patch Changes

- Updated dependencies [0fe02f3]
- Updated dependencies [3e043d7]
- Updated dependencies [5318153]
- Updated dependencies [5fb12dc]
- Updated dependencies [9901976]
- Updated dependencies [6136c5f]
- Updated dependencies [c9ba35d]
- Updated dependencies [373bb8c]
- Updated dependencies [6610b88]
- Updated dependencies [37c4812]
- Updated dependencies [5a6a830]
- Updated dependencies [4eb231d]
- Updated dependencies [b078210]
- Updated dependencies [4f09316]
- Updated dependencies [b947306]
- Updated dependencies [a546d43]
- Updated dependencies [8b666df]
- Updated dependencies [228e793]
- Updated dependencies [3ea4088]
- Updated dependencies [9d28100]
- Updated dependencies [1078faa]
- Updated dependencies [2237d1c]
- Updated dependencies [d92503d]
- Updated dependencies [61a5682]
  - @drizztdourden08/brock-electron@0.123.0
  - @drizztdourden08/brock-core@0.123.0
  - @drizztdourden08/brock-react@0.123.0

## 0.122.0

### Patch Changes

- Updated dependencies [3dedc49]
- Updated dependencies [fdc2c9e]
- Updated dependencies [9a2b877]
  - @drizztdourden08/brock-react@0.122.0
  - @drizztdourden08/brock-core@0.122.0
  - @drizztdourden08/brock-electron@0.122.0

## 0.121.0

### Minor Changes

- 0e226f6: The Archipelago network status gains the items sent to other players, hint points, the reconnect attempt and next retry time, the ping mean and sample count, and the tracker link progress of each player. Tracker links now follow the connection: a drop closes them and resets the roster, a reconnect reopens them, and a player's online state reads null until the server says otherwise.

  A received item from a negative location now names the server as its sender.

  A drop now closes the tracker links before the roster resets, so the roster asks again after the reconnect. A location scout lost to a drop is sent again on the next connect.

  The roster no longer sends '!players', so connecting no longer echoes it in every player's chat; online reads null until a Join, Part or tracker link says otherwise.

- bcc848f: The randomizer module now carries the Archipelia lobby client, the lobby socket and the Archipelago world export. A game plugs in through the new `ArchipelagoGame.archipelia` hook and plain inputs to the export functions. New `./preload` subpath exposes `window.api.randomizer` with the lobby socket and the save-files call.
- 33ce702: The randomizer session survives a paused core. Roll may be async and gets a RollContext. The world takes a WorldStamp. A poll.loaded hook asks for a rebaseline. registerRandomizerGame starts the runtime. Option defs carry choices, sections and hints, and a game options body gets the step props. A new ./memory subpath ships. Port-kit sessions take prepareAssets. Profile build hooks may be async. The isDisabled function gets the composed lock cause, and useLockCauseOf reads it.
- 046598d: The Connection step of the profile wizard now shows for any mode that has an entry in `views.connection`. An entry is either a body component, as before, or a `ConnectionView`: `{ Body, validate?, summary? }`. Both hooks get the connection slice values and the wizard values. The online mode keeps its server fields, its checks and its summary when the game gives no entry for it. The review lists the connection of a custom mode with its summary.

  `game.roll` now runs for every mode except online. `RollContext` carries the `mode` and the `connection` values of the wizard, as an opaque record the game reads. The wizard passes them on `CreateProfileOptions.randomizerConnection`, and other callers can pass them the same way.

  `roll` may return `joinedRoll(result)`, a `RollJoined` (`{ kind: 'joined', result }`), in place of a placement. No placement is written then. `game.onJoined(result, { profileId, config })` runs once the profile is created. A roll that returns a placement works as before. `isJoinedRoll` tells the two apart.

- 78b61a4: The randomizer module exports generic Archipelago adapter defaults (`idAdaptersOf`, `isFromServer`, `receivedOrderBySender`, `substituteForeign`) and the generic `deliverServerItem`, so a game no longer copies them.
- 19467a7: New `./archipelago` subpath with the Archipelago client types, plus `RandomizerGame.archipelago`, the online mode and its connection fields.
- 8dbd094: The checks tracker is generalized. A game fills it through optional `TrackerProvider` hooks: `artOf`, `facets`, `facetsOf`, `kindOf`, `badgesOf` and `statusesOf`, and `TrackerGrouping` takes a `description`. The checks view gains summary counts, status, kind and tag filters, and compact, detailed and card layouts. It shows a placeholder when `artOf` returns null. The spoiler page uses the same view. A game that sets the new optional `inventory` provider (`InventoryProvider`, layouts of areas, rows and tiered slots) gets an inventory widget. A game without it carries no inventory widget.
- e5d4133: A game connection body now gets the connection record as its value, and its patches go to that record. The renderer entry exports CONNECTION_SLICE, the wizard key of that record.
- 6c5b104: `GameWorldDef` takes an optional `seedValues(request)` hook. Its values fill `world.seedValues`, so rules can read seed nodes and the exported apworld answers them through `pre_rolled`.
- 904231b: `views.optionsStep` and `views.optionSubSteps` are removed. Use `views.optionTabs` and `views.optionsAside`.
- 7d77d92: A randomizer game can list extra wizard modes with an id, a label and a rank through the new `modes` field.
- dc9ed12: The module now carries the launch connect and LAN discovery glue. The main entry adds `createRandomizerMain({ mdns })` with the LAN handlers (beacon listener, optional injected mDNS browser, firewall status and allow) and `launchRendererFlags(argv)`. The preload bridge adds `lan`. The renderer entry adds `launchConnect`, `launchesConnection` and `awaitLaunchConnection`, driven by a `LaunchConnectHost` the game supplies. The `--ap-connect` and `--lobby-join` parsers are exported from the archipelago entry.
- 5c4d9b9: The archipelago entry exports openLobbyLink with its LobbyLink and LobbyLinkHandlers types, and the renderer entry exports the JoinFormOptions and JoinOutcome types of joinFromForm.
- 8bc0a84: The randomizer module now ships the Archipelia lobby setup and the profile fields. `LobbySetup` and its draft helpers (`useLanServers`, `useBrowsedLobbies`, `useLobbyCheck`, `useNetworkAccess`) read the module's own lobby client and LAN bridge. `ArchipeliaConnection` is a ready connection body: a game registers it under `views.connection` for its lobby mode. `lobbyConnectionFieldsOf`, `lobbyRowChip`, `buildLobbyFacts`, `lobbyStatusLine` and `randomizerFactsOf` build the saved fields, the row chip and the profile facts.
- 4bc7c8b: The randomizer log passes a line id (autoStart, armed, rerollFailed) as a third argument, so a game's own log can route those lines to another channel.
- 336cd72: Games can word the boot log lines through the optional `logText` on the game contract, and the boot gate result now carries the raw `detail` of a block.
- 5de71cd: Randomizer game modes take an optional when rule, and the wizard falls back to local when the chosen mode is hidden.
- 03cfe46: Add the randomizer module with its world model, seeded rng and schema checks.
- 64aee57: The randomizer module provides the online notice settings (`isNoticeKindShown`, `ONLINE_NOTICE_DEFAULTS`, `noticeSettingKey`), the online settings rows (`onlineSettingsSections`), and the `ArchipelagoFiles` view with its `ArchipelagoFilesSlot` run panel, which saves the player yaml and the world package to a picked folder.
- 47bed9c: The default options tab now renders each option as a row with a tag, a description, a control that follows the option kind and an optional pool impact cell, grouped by option group, with an Upcoming tab for options not yet implemented. OptionDef gains kind, range, group, description, details and implementation, and the renderer exports RandomizerOptionRow, OptionGroupList, OptionTabBody, UpcomingTabBody, PoolImpactCell and SpriteTileSet.
- 1118717: The options step and the Options page now share one options panel with a tab per section (or per `views.optionTabs` entry), a changed count on each tab and an optional `views.optionsAside`. A tab can bring its own `Body`. `views.connection[mode]` replaces the connection step body for a mode. `RollContext` gains `onProgress`, surfaced as `useRollProgress`. New exports `useOptionTab` and `randomizerReviewSections` serve an app's own wizard review. `views.optionsStep` and `views.optionSubSteps` are deprecated in favour of `optionTabs`.
- 657a652: RandomizerTypeRegistry takes an options slot, like frozenSettings. A game that sets it gets its own type for RandomizerProfileConfig.options; without it the type stays Record<string, unknown>.
- 17c731e: `addRandomizerPages` entries can carry a route, an order and a `when` predicate, and an entry whose key is a built-in page id (run, options, network, online, logs, spoiler) replaces that page in place.
- 869d990: The Run page is a dashboard grid: Summary, Progress, Recent activity, Players, Settings, then the game's run panels with their spans. A game run panel may be a plain component or a RunPanelDef with an id, title, span and Body. The Network page uses the same grid. The Logs page classifies entries with generic activity kinds, then the game's logRules. Labels gain counters, events and kinds. The dashboard building blocks (DashboardCard, StatTiles, tallyTile, sessionToneOf, formatTime) are exported from the renderer.
- 8075c58: Add the randomizer game contract, profile types, session and memory types, main profile hooks and the game registry.
- 69408a1: The `./session` export is main-process safe again. `createLocalSessionFactory`, `createOnlineSessionFactory`, `useSessionStore`, `startSession`, `stopActiveSession`, `currentRun`, `readPlacement`, `writePlacement`, `gateRandomizerBoot`, `startSessionRuntime` and `appRandomizerLog` reached `@drizztdourden08/brock-react`, so they now come from `@drizztdourden08/brock-randomizer/renderer`.
- 984bf8a: New `@drizztdourden08/brock-randomizer/test-kit` entry with the Archipelago test helpers a game's tests import: the fake server, the protocol harness with its fake core, and the apworld oracle rig, spoiler parser and forward replay.
- 6d4f75b: The randomizer renderer gains the tracker and run UI that apps used to write themselves. `CheckToasts` announces a check found and an online room notice, and reads the registered game's tracker. `DeliveryQueueIndicator` lists the items waiting to be delivered, fed by the delivery queue through `useDeliveryQueue`. `ProfileRandomizerTab` shows a run's seed, type and connection facts and its options, changed or all, with the shared option rows. The core entry exports `randomSeed`, which returns 16 hex characters from the platform crypto. The wizard review summary is already covered by `randomizerReviewSections`.
- b9c3974: New `./tracker` subpath with the tracker provider contract and its types, plus the `tracker`, `Checks` and `checksWidget` slots on the randomizer game.
- 4d900c3: Run panels take an actions slot, and run panels and option tabs now receive the mode and the ROM file name. The options aside shows as an extra tab on narrow panels, and a game's log rules now match before the default ones.
- 002b52a: The inventory and checks widget slots now also set padding, icon and popOut, through one shared `WidgetSlot` type. The inventory widget shows a notice above the grid when the tracker has an `artOf` and no slot has art, with the text taken from `inventory.missingArtNotice`.
- 036f7f9: The world kit now covers collection state, reachable regions, event sweeps, location checks and rule compile with a K-typed helper registry.
- 862617a: Add `createWorldKit<K>()`, which returns the rule builders, combinators, `always`, `never` and the main fill phase bound to one set of world keys.
- 6107040: The randomizer module now ships a generic Archipelago world model. worldModelOf takes a fill world, the option values and a set of hooks the game passes in, and returns the model the apworld loader reads. preRolledOf wraps it as the pre-rolled block. plainOptionValue and snapshotOfPlainOptions turn plain player-file values into option values against a game's option catalog.
- 1204737: A SpriteTileItem takes an optional badge number, shown at the top right of its tile, for a pick order. A tile without a sprite shows the item's name instead of an empty image.

### Patch Changes

- fc626de: New brock-core subpath `util` with the shared `mulberry32` and `itemAt`. The msu, input and randomizer modules now import them from core instead of keeping their own copies.
- 48bec99: Wizard step bodies get `onSubStepChange`. The randomizer options panel tab strip works while the wizard passes `subStep`, and reports each pick so the stepper can follow.
- 3e56930: Add createSpriteStore and spriteBaseUrl to port-kit, a manifest driven store for extracted sprites served through a product scheme. The randomizer renderer now exports defaultOptionTabs.
- ea48271: A slot that has DeathLink off now turns the DeathLink tag off, even when the connection asked for it.

  A refused session now disarms the game.

- 9857bb4: The world subpath no longer loads the profile augment, so a game that declares its own randomizer profile field can import it.
- 62b03f7: The run summary reads option entries without a cast, so apps that augment the options type with a plain interface typecheck.
- Updated dependencies [4fdf3fc]
- Updated dependencies [fc626de]
- Updated dependencies [eca6521]
- Updated dependencies [33ce702]
- Updated dependencies [a1382a3]
- Updated dependencies [11fca93]
- Updated dependencies [48bec99]
- Updated dependencies [de3e01a]
- Updated dependencies [8403f85]
- Updated dependencies [19f0362]
- Updated dependencies [9d171e3]
- Updated dependencies [2238ad1]
- Updated dependencies [24626e9]
- Updated dependencies [36c43fe]
- Updated dependencies [ad2d364]
- Updated dependencies [c56e771]
- Updated dependencies [054cf0c]
  - @drizztdourden08/brock-core@0.121.0
  - @drizztdourden08/brock-electron@0.121.0
  - @drizztdourden08/brock-react@0.121.0
