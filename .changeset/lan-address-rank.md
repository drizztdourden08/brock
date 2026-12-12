---
'@drizztdourden08/brock-electron': patch
---

The `lanAddresses()` helper puts the real network adapter first. It drops loopback and link-local addresses, and ranks virtual adapters (VirtualBox, VMware, Hyper-V, WSL, Docker) last, so a host-only VirtualBox address is no longer offered as the LAN address on Windows.
