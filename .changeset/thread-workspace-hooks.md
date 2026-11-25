---
'@drizztdourden08/brock-thread': patch
---

The thread tooling is now split into a generic core and a Brock layer. Nothing changes for your app: every export path and every verb works as before. Under the hood, the core reaches Brock only through hooks, so it can later be used without Brock. A workspace can set `defaultTarget` and `commands: { webBuild, packageBuild }`, and the new `THREAD_GLOBAL_PREFIX`, `THREAD_PORT_SLOT`, `THREAD_WORKTREE_PREFIX` and `THREAD_MODULES_STORE_DIR` variables work next to the `BROCK_` ones.
