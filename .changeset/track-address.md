---
'@drizztdourden08/brock-core': minor
'@drizztdourden08/brock-react': minor
'@drizztdourden08/brock-msu': minor
---

A long music track starts sooner on a phone. The `FileStore` has an optional `urlOf(path)`, which Capacitor answers, and a large file there is read from that address instead of as base64 over the bridge. The msu engine and session take `locateTrack`, and `locateTrackFile` makes one from a file store, so a long track plays from its address without being read first.
