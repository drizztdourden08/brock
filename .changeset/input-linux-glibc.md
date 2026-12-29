---
'@drizztdourden08/brock-input': patch
---

On Linux, the controller addon (1.3.2) loads on Ubuntu 22.04 and Ubuntu 24.04. The files of 1.3.1 asked for glibc 2.43 and shipped SDL under a name the addon does not look for. They now need glibc 2.35, and SDL ships as `libSDL3.so.0`.
