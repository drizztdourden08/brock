---
'@drizztdourden08/brock-electron': minor
---

Hidden launches now render on the GPU by default. Before, every hidden launch drew on the CPU with SwiftShader.

Pass `--software` to get the old software path. It is still used on its own when `CI` is set to anything but `false` or `0`, and `--gpu` keeps the GPU there. When both flags are given, `--software` wins. A machine without a GPU that does not set `CI` must pass `--software`. Screenshot baseline runs stay on software.
