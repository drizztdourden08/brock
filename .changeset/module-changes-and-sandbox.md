---
'@drizztdourden08/brock-core': minor
'@drizztdourden08/brock-build': minor
'@drizztdourden08/brock-electron': minor
'@drizztdourden08/brock-react': minor
'@drizztdourden08/brock-catalog': patch
---

The modules of `BrockApp` may change while the app runs, and nothing else mounts again. A title bar action that is a hook no longer breaks the app when its module comes or goes. `onModuleProblem` leaves out a clashing bucket or screen of a module and tells the app. `product.window.sandbox: true` runs every window in the system sandbox. A catalog download stops as soon as it is larger than the published item.
