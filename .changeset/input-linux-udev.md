---
'@drizztdourden08/brock-input': patch
---

On Linux, the controller addon (1.3.1) no longer takes every USB controller away from the system. The controller library is now built with udev, and a source build stops when `libudev-dev` is missing.
