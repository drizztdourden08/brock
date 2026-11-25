---
'@drizztdourden08/brock-thread': minor
'@drizztdourden08/brock': patch
---

brock-thread now builds on the shared thread core in `@drizztdourden08/standards`. The commands, options and import paths stay the same. The Brock parts stay here: upgrade, mobile, linux, the electron launch hooks, the prewarm, the user data setup and the cached electron binary. The new `THREAD_GLOBAL_PREFIX`, `THREAD_PORT_SLOT`, `THREAD_WORKTREE_PREFIX` and `THREAD_MODULES_STORE_DIR` variables work next to the `BROCK_` ones. The `brock` command also accepts a repo whose thread command comes from `@drizztdourden08/standards`.
