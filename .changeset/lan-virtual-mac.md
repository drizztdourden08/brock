---
'@drizztdourden08/brock-electron': patch
---

`lanAddresses()` ranks a virtual adapter after the real ones by its MAC prefix too, so a VirtualBox, VMware, Hyper-V or Parallels adapter that Windows names `Ethernet 2` no longer comes first.
