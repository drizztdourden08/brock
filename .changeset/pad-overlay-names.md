---
'@drizztdourden08/brock-input': minor
---

`PadOverlay` can draw a controller without the names around it: pass `names={false}` and it fills its box. An app can now feed that drawing from a connected controller with `usePadOverlay`, or from a reading of its own with `padToOverlayState`.
