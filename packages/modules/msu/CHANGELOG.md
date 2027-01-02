# @drizztdourden08/brock-msu

## 0.137.2

### Patch Changes

- ee86ea5: Changing the music no longer stops the game on phones. MSU-1 and opuz files are decoded and rebuilt in slices of 4 ms with room for frames between them, and a long MSU-1 file with an address plays from it without being read through the native bridge.
- Updated dependencies [ee86ea5]
  - @drizztdourden08/brock-react@0.137.2
  - @drizztdourden08/brock-tools@0.137.2
  - @drizztdourden08/brock-core@0.137.2
  - @drizztdourden08/brock-electron@0.137.2

## 0.137.1

### Patch Changes

- @drizztdourden08/brock-core@0.137.1
- @drizztdourden08/brock-electron@0.137.1
- @drizztdourden08/brock-tools@0.137.1
- @drizztdourden08/brock-react@0.137.1

## 0.137.0

### Patch Changes

- @drizztdourden08/brock-core@0.137.0
- @drizztdourden08/brock-electron@0.137.0
- @drizztdourden08/brock-tools@0.137.0
- @drizztdourden08/brock-react@0.137.0

## 0.136.0

### Patch Changes

- Updated dependencies [2953b01]
  - @drizztdourden08/brock-core@0.136.0
  - @drizztdourden08/brock-electron@0.136.0
  - @drizztdourden08/brock-react@0.136.0
  - @drizztdourden08/brock-tools@0.136.0

## 0.135.1

### Patch Changes

- Updated dependencies [c523811]
- Updated dependencies [0c644dc]
  - @drizztdourden08/brock-electron@0.135.1
  - @drizztdourden08/brock-core@0.135.1
  - @drizztdourden08/brock-react@0.135.1
  - @drizztdourden08/brock-tools@0.135.1

## 0.135.0

### Patch Changes

- Updated dependencies [8dcbbe1]
  - @drizztdourden08/brock-react@0.135.0
  - @drizztdourden08/brock-core@0.135.0
  - @drizztdourden08/brock-tools@0.135.0
  - @drizztdourden08/brock-electron@0.135.0

## 0.134.3

### Patch Changes

- @drizztdourden08/brock-core@0.134.3
- @drizztdourden08/brock-electron@0.134.3
- @drizztdourden08/brock-tools@0.134.3
- @drizztdourden08/brock-react@0.134.3

## 0.134.2

### Patch Changes

- @drizztdourden08/brock-core@0.134.2
- @drizztdourden08/brock-electron@0.134.2
- @drizztdourden08/brock-tools@0.134.2
- @drizztdourden08/brock-react@0.134.2

## 0.134.1

### Patch Changes

- Updated dependencies [cd9ca8d]
  - @drizztdourden08/brock-electron@0.134.1
  - @drizztdourden08/brock-react@0.134.1
  - @drizztdourden08/brock-tools@0.134.1
  - @drizztdourden08/brock-core@0.134.1

## 0.134.0

### Patch Changes

- @drizztdourden08/brock-core@0.134.0
- @drizztdourden08/brock-electron@0.134.0
- @drizztdourden08/brock-tools@0.134.0
- @drizztdourden08/brock-react@0.134.0

## 0.133.0

### Patch Changes

- @drizztdourden08/brock-core@0.133.0
- @drizztdourden08/brock-electron@0.133.0
- @drizztdourden08/brock-tools@0.133.0
- @drizztdourden08/brock-react@0.133.0

## 0.132.0

### Patch Changes

- @drizztdourden08/brock-core@0.132.0
- @drizztdourden08/brock-electron@0.132.0
- @drizztdourden08/brock-tools@0.132.0
- @drizztdourden08/brock-react@0.132.0

## 0.131.1

### Patch Changes

- @drizztdourden08/brock-core@0.131.1
- @drizztdourden08/brock-electron@0.131.1
- @drizztdourden08/brock-tools@0.131.1
- @drizztdourden08/brock-react@0.131.1

## 0.131.0

### Patch Changes

- @drizztdourden08/brock-core@0.131.0
- @drizztdourden08/brock-electron@0.131.0
- @drizztdourden08/brock-tools@0.131.0
- @drizztdourden08/brock-react@0.131.0

## 0.130.1

### Patch Changes

- @drizztdourden08/brock-core@0.130.1
- @drizztdourden08/brock-electron@0.130.1
- @drizztdourden08/brock-tools@0.130.1
- @drizztdourden08/brock-react@0.130.1

## 0.130.0

### Patch Changes

- @drizztdourden08/brock-core@0.130.0
- @drizztdourden08/brock-electron@0.130.0
- @drizztdourden08/brock-tools@0.130.0
- @drizztdourden08/brock-react@0.130.0

## 0.129.0

### Minor Changes

- 61c9a4f: A long music track starts sooner on a phone. The `FileStore` has an optional `urlOf(path)`, which Capacitor answers, and a large file there is read from that address instead of as base64 over the bridge. The msu engine and session take `locateTrack`, and `locateTrackFile` makes one from a file store, so a long track plays from its address without being read first.

### Patch Changes

- a13c378: The README says that streaming a long track needs `blob:` in the `media-src` of the app's Content Security Policy.
- Updated dependencies [50d388c]
- Updated dependencies [055ce78]
- Updated dependencies [61c9a4f]
  - @drizztdourden08/brock-react@0.129.0
  - @drizztdourden08/brock-core@0.129.0
  - @drizztdourden08/brock-tools@0.129.0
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
  - @drizztdourden08/brock-tools@0.128.0

## 0.127.2

### Patch Changes

- @drizztdourden08/brock-core@0.127.2
- @drizztdourden08/brock-electron@0.127.2
- @drizztdourden08/brock-tools@0.127.2
- @drizztdourden08/brock-react@0.127.2

## 0.127.1

### Patch Changes

- Updated dependencies [ebf7e3a]
- Updated dependencies [b9ca782]
  - @drizztdourden08/brock-react@0.127.1
  - @drizztdourden08/brock-electron@0.127.1
  - @drizztdourden08/brock-tools@0.127.1
  - @drizztdourden08/brock-core@0.127.1

## 0.127.0

### Patch Changes

- 2d4362d: The studio, music debugger, audition player and optimize dialog now follow the app language. New message keys in the msu namespace use the prefixes audition, debugger, preview, studio, sounds, file, files, summary, optimize, pack, toolbar, layer, interval, effects and store. The slot titles and the sound filter placeholder of a studio game now accept a message and a string.
- Updated dependencies [5e95406]
- Updated dependencies [6ec1295]
- Updated dependencies [5a07531]
- Updated dependencies [fd5cb78]
- Updated dependencies [8b852fe]
  - @drizztdourden08/brock-react@0.127.0
  - @drizztdourden08/brock-electron@0.127.0
  - @drizztdourden08/brock-tools@0.127.0
  - @drizztdourden08/brock-core@0.127.0

## 0.126.0

### Minor Changes

- 5ad1408: Decoded tracks now stay under a byte budget, and long tracks stream on touch hosts. Importing a pack holds one unpacked entry at a time.

  Upgrading: `readMsulPack` now returns `walkFiles`, which hands each file to a callback, in place of the `files` array. `unzip` takes an `onEntry` callback and returns the entry count.

### Patch Changes

- Updated dependencies [5ad1408]
  - @drizztdourden08/brock-react@0.126.0
  - @drizztdourden08/brock-tools@0.126.0
  - @drizztdourden08/brock-core@0.126.0
  - @drizztdourden08/brock-electron@0.126.0

## 0.125.0

### Patch Changes

- Updated dependencies [c01e569]
  - @drizztdourden08/brock-react@0.125.0
  - @drizztdourden08/brock-tools@0.125.0
  - @drizztdourden08/brock-core@0.125.0
  - @drizztdourden08/brock-electron@0.125.0

## 0.124.14

### Patch Changes

- Updated dependencies [474d42e]
  - @drizztdourden08/brock-electron@0.124.14
  - @drizztdourden08/brock-tools@0.124.14
  - @drizztdourden08/brock-core@0.124.14
  - @drizztdourden08/brock-react@0.124.14

## 0.124.13

### Patch Changes

- Updated dependencies [e61e84d]
  - @drizztdourden08/brock-electron@0.124.13
  - @drizztdourden08/brock-tools@0.124.13
  - @drizztdourden08/brock-core@0.124.13
  - @drizztdourden08/brock-react@0.124.13

## 0.124.12

### Patch Changes

- Updated dependencies [e5776a0]
  - @drizztdourden08/brock-core@0.124.12
  - @drizztdourden08/brock-electron@0.124.12
  - @drizztdourden08/brock-tools@0.124.12
  - @drizztdourden08/brock-react@0.124.12

## 0.124.11

### Patch Changes

- Updated dependencies [79d1b3d]
  - @drizztdourden08/brock-electron@0.124.11
  - @drizztdourden08/brock-tools@0.124.11
  - @drizztdourden08/brock-core@0.124.11
  - @drizztdourden08/brock-react@0.124.11

## 0.124.10

### Patch Changes

- @drizztdourden08/brock-core@0.124.10
- @drizztdourden08/brock-electron@0.124.10
- @drizztdourden08/brock-tools@0.124.10
- @drizztdourden08/brock-react@0.124.10

## 0.124.9

### Patch Changes

- @drizztdourden08/brock-core@0.124.9
- @drizztdourden08/brock-electron@0.124.9
- @drizztdourden08/brock-tools@0.124.9
- @drizztdourden08/brock-react@0.124.9

## 0.124.8

### Patch Changes

- @drizztdourden08/brock-core@0.124.8
- @drizztdourden08/brock-electron@0.124.8
- @drizztdourden08/brock-tools@0.124.8
- @drizztdourden08/brock-react@0.124.8

## 0.124.7

### Patch Changes

- Updated dependencies [550b4e6]
  - @drizztdourden08/brock-react@0.124.7
  - @drizztdourden08/brock-tools@0.124.7
  - @drizztdourden08/brock-core@0.124.7
  - @drizztdourden08/brock-electron@0.124.7

## 0.124.6

### Patch Changes

- @drizztdourden08/brock-core@0.124.6
- @drizztdourden08/brock-electron@0.124.6
- @drizztdourden08/brock-tools@0.124.6
- @drizztdourden08/brock-react@0.124.6

## 0.124.5

### Patch Changes

- Updated dependencies [9e43a5c]
  - @drizztdourden08/brock-electron@0.124.5
  - @drizztdourden08/brock-tools@0.124.5
  - @drizztdourden08/brock-core@0.124.5
  - @drizztdourden08/brock-react@0.124.5

## 0.124.4

### Patch Changes

- @drizztdourden08/brock-core@0.124.4
- @drizztdourden08/brock-electron@0.124.4
- @drizztdourden08/brock-tools@0.124.4
- @drizztdourden08/brock-react@0.124.4

## 0.124.3

### Patch Changes

- c0c29fe: Every package is now MIT licensed, with an MIT LICENSE file at the repo root.
- Updated dependencies [c0c29fe]
  - @drizztdourden08/brock-core@0.124.3
  - @drizztdourden08/brock-electron@0.124.3
  - @drizztdourden08/brock-tools@0.124.3
  - @drizztdourden08/brock-react@0.124.3

## 0.124.2

### Patch Changes

- @drizztdourden08/brock-core@0.124.2
- @drizztdourden08/brock-electron@0.124.2
- @drizztdourden08/brock-tools@0.124.2
- @drizztdourden08/brock-react@0.124.2

## 0.124.1

### Patch Changes

- Updated dependencies [519b414]
  - @drizztdourden08/brock-electron@0.124.1
  - @drizztdourden08/brock-tools@0.124.1
  - @drizztdourden08/brock-core@0.124.1
  - @drizztdourden08/brock-react@0.124.1

## 0.124.0

### Patch Changes

- @drizztdourden08/brock-core@0.124.0
- @drizztdourden08/brock-electron@0.124.0
- @drizztdourden08/brock-tools@0.124.0
- @drizztdourden08/brock-react@0.124.0

## 0.123.0

### Minor Changes

- 37c4812: The tools, catalog, secrets and msu modules ship their strings as message keys in their own namespaces. `ToolDef.installHint`, `ToolState.hint` and the catalog install bar text are `Text`. Tessera object entries such as `anchor.names` and `toolbars.sides` render one key per sub-key and are read back the same way.
- 9d28100: A job line is a `Text`. `JobHandle.step`, `progress`, `line` and `done` take a string or a `msg` key with values, and `JobSnapshot.line` carries it. The job dialog, the catalog install bar and the MSU import form show it in the active language.

### Patch Changes

- 3ea4088: Widget, widget kit, kit overlay, kit requirement and job titles now accept message references and resolve them where they are shown.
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
  - @drizztdourden08/brock-tools@0.123.0

## 0.122.0

### Patch Changes

- Updated dependencies [3dedc49]
- Updated dependencies [fdc2c9e]
- Updated dependencies [9a2b877]
  - @drizztdourden08/brock-react@0.122.0
  - @drizztdourden08/brock-tools@0.122.0
  - @drizztdourden08/brock-core@0.122.0
  - @drizztdourden08/brock-electron@0.122.0

## 0.121.0

### Minor Changes

- 5031d68: New `@drizztdourden08/brock-msu/format` entry exposes the MSU-1 format constants (`MSU1_MAGIC_TEXT`, `MSU1_HEADER_BYTES`, `MSU1_SAMPLE_RATE`, `MSU1_CHANNELS`, `MSU1_BYTES_PER_FRAME`) and `msu1FrameCount`.
- 207e6af: New module brock-msu, the shared MSU-1 and MSU-L music module. The game supplies its track loops, music classifier, sound channels and save paths through `defineMsuGame`, and the core calls through an `MsuHost`.
- 12d5cb4: The MSU module gains its host side and the first part of its studio UI. A new `msu` IPC namespace carries `.msul` reading, the optimize measure and convert run with progress events, and the audio probe. The main entry holds the handlers and the ffmpeg tool definition, and the renderer entry holds `defineMsuStudio`, `MsuStudioProvider`, the music debugger widget, file audition and `useMsulOpen`. The renderer also exposes `createMsuStore(game, deps)`, the pack store behind the studio, and `useMsuStudio()`, which returns the game and the store.

### Patch Changes

- fc626de: New brock-core subpath `util` with the shared `mulberry32` and `itemAt`. The msu, input and randomizer modules now import them from core instead of keeping their own copies.
- b074ccb: The MSU renderer now has a default export so the host can load it. MsuStudioPage, MsuStudioProvider and createMsuStore accept any game built with defineMsuStudio, whatever its Ctx and Target.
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
- Updated dependencies [2c06b16]
- Updated dependencies [054cf0c]
  - @drizztdourden08/brock-core@0.121.0
  - @drizztdourden08/brock-electron@0.121.0
  - @drizztdourden08/brock-react@0.121.0
  - @drizztdourden08/brock-tools@0.121.0
