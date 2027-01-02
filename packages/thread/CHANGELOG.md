# @drizztdourden08/brock-thread

## 0.137.2

### Patch Changes

- @drizztdourden08/build-cache@0.137.2

## 0.137.1

### Patch Changes

- @drizztdourden08/build-cache@0.137.1

## 0.137.0

### Patch Changes

- @drizztdourden08/build-cache@0.137.0

## 0.136.0

### Patch Changes

- @drizztdourden08/build-cache@0.136.0

## 0.135.1

### Patch Changes

- @drizztdourden08/build-cache@0.135.1

## 0.135.0

### Patch Changes

- @drizztdourden08/build-cache@0.135.0

## 0.134.3

### Patch Changes

- @drizztdourden08/build-cache@0.134.3

## 0.134.2

### Patch Changes

- @drizztdourden08/build-cache@0.134.2

## 0.134.1

### Patch Changes

- @drizztdourden08/build-cache@0.134.1

## 0.134.0

### Patch Changes

- @drizztdourden08/build-cache@0.134.0

## 0.133.0

### Patch Changes

- @drizztdourden08/build-cache@0.133.0

## 0.132.0

### Patch Changes

- @drizztdourden08/build-cache@0.132.0

## 0.131.1

### Patch Changes

- @drizztdourden08/build-cache@0.131.1

## 0.131.0

### Patch Changes

- @drizztdourden08/build-cache@0.131.0

## 0.130.1

### Patch Changes

- @drizztdourden08/build-cache@0.130.1

## 0.130.0

### Patch Changes

- @drizztdourden08/build-cache@0.130.0

## 0.129.0

### Patch Changes

- @drizztdourden08/build-cache@0.129.0

## 0.128.0

### Patch Changes

- @drizztdourden08/build-cache@0.128.0

## 0.127.2

### Patch Changes

- @drizztdourden08/build-cache@0.127.2

## 0.127.1

### Patch Changes

- @drizztdourden08/build-cache@0.127.1

## 0.127.0

### Patch Changes

- @drizztdourden08/build-cache@0.127.0

## 0.126.0

### Patch Changes

- @drizztdourden08/build-cache@0.126.0

## 0.125.0

### Patch Changes

- @drizztdourden08/build-cache@0.125.0

## 0.124.14

### Patch Changes

- @drizztdourden08/build-cache@0.124.14

## 0.124.13

### Patch Changes

- @drizztdourden08/build-cache@0.124.13

## 0.124.12

### Patch Changes

- ec61292: The thread package needs standards 0.18.7, whose clone detector skips import blocks.
  - @drizztdourden08/build-cache@0.124.12

## 0.124.11

### Patch Changes

- @drizztdourden08/build-cache@0.124.11

## 0.124.10

### Patch Changes

- @drizztdourden08/build-cache@0.124.10

## 0.124.9

### Patch Changes

- 104096b: The brock-thread package needs standards 0.18.6, whose launcher runs the global Brock first, so a synced app command reaches Brock again.
  - @drizztdourden08/build-cache@0.124.9

## 0.124.8

### Patch Changes

- 07e82cb: The upgrade rebuilds the lockfile from the registry after the gate even when a gate step fails, so a red worktree left to fix no longer holds the localpkg paths.
  - @drizztdourden08/build-cache@0.124.8

## 0.124.7

### Patch Changes

- @drizztdourden08/build-cache@0.124.7

## 0.124.6

### Patch Changes

- @drizztdourden08/build-cache@0.124.6

## 0.124.5

### Patch Changes

- @drizztdourden08/build-cache@0.124.5

## 0.124.4

### Patch Changes

- 361f515: brock-thread needs standards 0.18.3 or later, so an upgraded app gets the launcher without a nested ternary and its lint passes.
  - @drizztdourden08/build-cache@0.124.4

## 0.124.3

### Patch Changes

- c0c29fe: Every package is now MIT licensed, with an MIT LICENSE file at the repo root.
- 7ea9b4e: `brock upgrade` with localpkg on rebuilds the lockfile from the registry before it commits, so the commit carries no local tarball paths or pnpmfile checksum.
- Updated dependencies [c0c29fe]
  - @drizztdourden08/build-cache@0.124.3

## 0.124.2

### Patch Changes

- @drizztdourden08/build-cache@0.124.2

## 0.124.1

### Patch Changes

- 9a2fe92: `worktree launch` now records its dev run too, so `brock build` refuses while that run is live, not only under `brock dev`.
  - @drizztdourden08/build-cache@0.124.1

## 0.124.0

### Minor Changes

- 3bf46e0: brock-thread now builds on the shared thread core in `@drizztdourden08/standards`. The commands, options and import paths stay the same. The Brock parts stay here: upgrade, mobile, linux, the electron launch hooks, the prewarm, the user data setup and the cached electron binary. The new `THREAD_GLOBAL_PREFIX`, `THREAD_PORT_SLOT`, `THREAD_WORKTREE_PREFIX` and `THREAD_MODULES_STORE_DIR` variables work next to the `BROCK_` ones. The `brock` command also accepts a repo whose thread command comes from `@drizztdourden08/standards`.

### Patch Changes

- @drizztdourden08/build-cache@0.124.0

## 0.123.0

### Patch Changes

- 15fa526: `brock sync` no longer lowers a Brock range that is above `brock.version`. It keeps the range and warns that the pin is behind, with the `brock upgrade` command that moves it. `brock upgrade` still moves every range to its target, a downgrade included. `followBrockPin` takes `{ keepAhead: true }` for this and returns the kept fields as `ahead`.
- 3845c0e: Worktree and upgrade installs pass `--config.confirm-modules-purge=false`. The old camelCase key was ignored by pnpm, so an install with no terminal still stopped on ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY when it had to recreate node_modules.
  - @drizztdourden08/build-cache@0.123.0

## 0.122.0

### Patch Changes

- 0ecf991: Local CI runs lint only the committed change, so the install in the CI worktree no longer forces a whole-tree lint.
  - @drizztdourden08/build-cache@0.122.0

## 0.121.0

### Patch Changes

- @drizztdourden08/build-cache@0.121.0

## 0.120.1

### Patch Changes

- 302d55f: Electron apps and apps started for the user show their window again on Windows.
  - @drizztdourden08/build-cache@0.120.1

## 0.120.0

### Patch Changes

- @drizztdourden08/build-cache@0.120.0

## 0.119.0

### Patch Changes

- f3562da: Every child process Brock starts now hides its console window on Windows. Bursts of console windows no longer open on the desktop.
  - @drizztdourden08/build-cache@0.119.0

## 0.118.2

### Patch Changes

- @drizztdourden08/build-cache@0.118.2

## 0.118.1

### Patch Changes

- @drizztdourden08/build-cache@0.118.1

## 0.118.0

### Minor Changes

- 71a87da: `pr push` now pushes the base branch from the main checkout, for every repo of the family. Run it with no name on the base branch there, or name the base branch. It fetches origin first, refuses a diverged base with the commit counts of each side, never forces, and states the count, the range and the commit subjects before it pushes. A base branch checked out in a worktree is still refused.

### Patch Changes

- @drizztdourden08/build-cache@0.118.0

## 0.117.1

### Patch Changes

- 791bd94: `upgrade` installs without a frozen lockfile after the migrations run. A migration that adds a dependency (such as `koffi-dependency` in 0.117.0) changes `package.json`, so the old frozen install failed with `ERR_PNPM_OUTDATED_LOCKFILE`. The new lockfile is part of the upgrade commit.
  - @drizztdourden08/build-cache@0.117.1

## 0.117.0

### Patch Changes

- @drizztdourden08/build-cache@0.117.0

## 0.116.1

### Patch Changes

- def8745: Add `brock ci --here`, a cheap gate for `pr merge --local`. It runs the planned steps in the current checkout, skips the install, and needs HEAD to be the commit under test with a clean tracked tree. The record carries `place: 'here'`, and `--here`, `--localpkg` and `--no-cache` no longer take the next word as a value.
- 300bdce: Make the local check run cheap and bounded. A step that passed for the same git tree is reused, every step has a hard time limit that stops its process tree, a queued run treats a holder past its own budget as hung, GitHub-only jobs are left out of the plan, and the steps run cheap first. The tests cover only files changed since the merge base (the last release tag on a release), and `brock lint` reads `BROCK_LINT_MODE` (all or changed) so the runner no longer sets CI.
- bf8c37b: `brock release` starts `gh` only through the guarded wrapper, so every `gh` call it makes refuses in local mode by itself, not only through the check at the start of the verb. A test now fails if any source file outside the wrapper starts `gh`. The replay verbs are the one exception: they run only in remote mode and with `--go`.
- 372a5d1: A fresh worktree of an app linked to Brock with `--local` reuses the shared main and preload builds and the renderer pre-bundle. pnpm writes each `link:` version relative to the checkout, so `node_modules/.pnpm/lock.yaml` differed per worktree and both cache keys missed. The keys now read that lockfile with every `link:` path that leaves the install folder as an absolute path; a lockfile without such a link keys as before. `<repo> worktree launch` now restores the shared main and preload builds before `electron-vite dev`, as `brock dev` does, through the new `@drizztdourden08/brock-build/restore-shared-build` export.
- a8271cc: Add `replay plan` and `replay run --go`. Replay moves local work to GitHub on the owner's go: it pushes the integration branch after a fast-forward check, opens a GitHub pull request for each merged local one, and publishes the exact release tarballs after a sha512 check before it creates the GitHub release. It refuses in local mode and without `--go`, stops at the first failure, and skips what is already done.
- 867ff06: `replay` regenerates consumer lockfiles and refuses localpkg ones. When localpkg is on for the repo, or a package.json depends on a package localpkg moved, the plan starts with a lockfile step: `localpkg off`, a normal `pnpm install` against the registry, a check that `pnpm-lock.yaml` holds no `file:` outside the repo and no `.coord/localpkg`, and a commit `chore: lockfile for the replayed versions` on the integration branch. The step is BLOCKED while a version it needs is not on the registry. Before any push, `replay` scans every commit to push and stops with exit 1, naming the commit and file, when a committed `pnpm-lock.yaml` points at `.coord/localpkg` or at a `file:` path outside the repo.
- c7f4e3d: A new worktree starts from what another checkout of the same lockfile already has, instead of installing and building again.

  - `worktree create` links `node_modules` from the main checkout, or the newest other worktree, when its installed lockfile equals the new one byte for byte. Packages point into a shared copy of that checkout's package store, built once per lockfile; workspace packages point into the new worktree. On Archipelia this took 1.4 s instead of two minutes of `pnpm install`, after a one-time copy of the package store (184 s). Any mismatch or failure runs `pnpm install` as before, and `--no-clone` always does.
  - A plain `pnpm install` in a cloned worktree asks to recreate `node_modules` and never writes into the shared store. `worktree remove` deletes the links only.
  - `worktree create` also copies the build records, and the generated outputs (`dist`, `guide`, brand icons) when the source's app folder matches the new commit. It skips the background prewarm when the records came over.
  - The main and preload build records key repository files on their git content instead of their path and file time, so a record written in one checkout is reused in another checkout of the same tree. Records written by an older Brock are built once again.
  - The shared renderer dependency cache stores sources relative to the package store, so it seeds a cloned worktree too, and the renderer dev server may serve files from the package store wherever pnpm keeps it.
  - A cloned worktree is locked until `worktree remove` has removed its links. The shared store records what each package folder holds, so a damaged store is detected and reported at start and prewarm; the next create builds a fresh entry beside it and never deletes the old one. A store holds only links inside its entry, a source whose `node_modules` is a link is refused, and Electron in a shared store is never repaired from a worktree.
  - Each clone records itself in the store entry (`users/<hash>.json`), so Argus can tell which entries are in use.

- f6bdd29: The pnpm installs that `worktree create` and `upgrade` run no longer stop on the purge question. pnpm asks before it rebuilds a node_modules folder it cannot reuse, and with no terminal that ask aborted the install with ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY and left a tree without vitest. The CLI now passes `--config.confirmModulesPurge=false`. When an install still fails, `worktree create` stops with a non-zero exit and an error that names the folder and the pnpm exit code, next to pnpm's own output.
- Updated dependencies [642161a]
- Updated dependencies [1a4dd9c]
- Updated dependencies [bd6aab3]
- Updated dependencies [372a5d1]
- Updated dependencies [638384e]
- Updated dependencies [6c18c29]
- Updated dependencies [505d97a]
  - @drizztdourden08/build-cache@0.116.1

## 0.116.0

### Minor Changes

- 0b1dafe: Use the per-user build cache, so a fresh worktree stops rebuilding and re-extracting what the machine already has.

  - The Electron main build of `brock dev` and `worktree launch` no longer compiles installed `@drizztdourden08` packages. Each version is compiled once per machine, copied to `node_modules/.build-cache` and imported at runtime. Linked packages, UI packages and anything that depends on one stay compiled in as before. Production builds, the preload and the renderer are unchanged.
  - `brock dev`, `brock start` and `worktree launch` copy the Electron binary from the cache into a fresh install, checked against its hash, instead of extracting it again, and add each new version to the cache from a detached process, so a short command never cuts the copy.
  - `brock cache list` prints the cache entries. Brock never deletes from the cache; Argus prunes it.
  - `worktree create` starts `brock prewarm` in the background after the install: it syncs the app, restores Electron, builds main and preload for dev and pre-bundles the renderer dependencies, so the first launch finds them ready. Every launch (`worktree launch`, dev or prod, `brock dev`, `brock build` and `brock start`) that starts while it runs waits for it instead of doing the same work twice, and says when it starts waiting and how the prewarm ended. The prewarm keeps a record with a heartbeat in `node_modules/.vite/brock-prewarm.json`, so a crashed one never holds a launch; its log is `node_modules/.vite/brock-prewarm.log`.
  - `worktree create` installs a workspace once. It ran `pnpm install` again in the app folder, once per target, even when the root install had already filled it.

- dc45306: The local CI now runs the same steps as the GitHub workflow. `brock ci` reads the repo's `.github/workflows/ci.yml` (`--workflow <file>` picks another) and runs every job: `run:` steps in order with their env, working directory and shell (Git Bash, pwsh, cmd), `needs:` order, `if:` on `github.event_name` from `--trigger`, and the matrix entries that match this machine. The common actions are mapped (checkout, setup-node, pnpm/action-setup and cache are no-ops; upload-artifact copies its files beside the record), secrets are empty and a pnpm install is the offline one. Anything the runner cannot do is recorded `skipped-local` with the reason. Each record step is named `<job> / <step>` and carries a `job` field; `publish.requiredChecks` matches a job or a step name. Repos without a workflow keep the `gate.scripts` path. The package now depends on `yaml`.
- 8fc2d6b: Development can now stay on the machine. A local mode switch (`~/.coord/remote.json`, local when the file is missing) makes the thread verbs stop calling `gh` and stop fetching or pushing: `pr push`, `pr open` and `release` print what they would do and that it waits for replay. A new `ci` verb (`<repo> ci`, also `brock ci`) runs the repo's gate steps in a temporary worktree at a commit with an offline install and writes one check-run record per run to `~/.coord/ci/<project>/`, with a log file per step. A new `pr merge --local PR-n` merges a pull request with git, only when the newest check run of its head commit has every required step passing. `publish.requiredChecks` in `brock.workspace.mjs` names the required steps.
- 824083a: Add `brock release --local [--channel latest]`, the release step with no GitHub. It cuts `release/local-<version>`, runs `changeset version`, holds back until the release note passes (exit 2, then run it again), packs every changed public package with `pnpm pack` into `~/.coord/releases/<project>/<channel>/<version>/` with `notes.md` and `release.json` (written last), and opens a local pull request record. It never merges. The last line printed is the `release.json` path.

### Patch Changes

- 907c265: Make every delete in brock-thread safe against links, so removing a worktree can never delete files of the main checkout.

  - Every delete goes through one function. It deletes only strictly inside the folder its caller owns, by path and by real path. It removes a symlink or a junction as a link and never follows it. It refuses a main checkout and a folder with a `.git` folder inside.
  - `worktree remove`, `worktree finish`, the leftover and remnant removal, the `.user-data` delete and the `ci` temporary worktree removal remove every link in the worktree first, before `git worktree remove` runs. Git for Windows follows a junction when it deletes a folder.
  - The git calls of a removal ignore `GIT_DIR`, `GIT_WORK_TREE` and the other variables that name a repository.
  - `ci` keeps its temporary worktree in `<parent>/.brock-ci/<repo folder>`, outside the checkout. A step whose working directory leaves it is not run. A run that deleted a tracked file of the main checkout fails with a `DATA LOSS` summary.

- b686ea7: `brock ci <name>` now takes a job name or a step name, so `brock ci lint` runs the lint step. An unknown name lists the jobs and steps.

  A queued run now waits up to 240 minutes for the run ahead of it (was 30). A full gate takes about 30 minutes, so three queued PRs timed out.

  `brock ci --pr PR-n` without `--commit` now checks the head branch of that pull request. Before, it checked the current checkout, so a PR check ran on the base branch.

- Updated dependencies [0092808]
  - @drizztdourden08/build-cache@0.116.0

## 0.115.5

## 0.115.4

## 0.115.3

### Patch Changes

- 67fa480: Fix `worktree remove` failing with "ENOENT lstat" when an ignored folder was already gone because its parent was deleted first. A vanished path is now skipped at every step of the delete, the ignored folders are listed once with children of a listed parent dropped, and the removal goes on to `git worktree remove` and prune. The check that a path stays inside the worktree is unchanged.

## 0.115.2

## 0.115.1

### Patch Changes

- aeb8775: Fix three things in `worktree remove`. Git's "Function not implemented" error is no longer shown when Brock's own delete handles the folder; it prints one plain line, and git's message only if the removal fails. It now deletes the branch of an upgrade throwaway (`brock-<version>`, with only `Upgrade Brock to <version>` commits) even when it was never pushed. `worktree remove <path>` clears a leftover folder under the worktrees folder that git no longer lists, without following links or touching anything outside it.

## 0.115.0

## 0.114.0

### Patch Changes

- b14e0f1: Make `worktree finish` and `worktree remove` work on Windows when `node_modules` holds paths past 260 characters. Git runs with long paths on, the ignored folders are deleted first through Node (links are removed, never followed, and nothing outside the worktree is touched), and a locked file is retried and then reported instead of hanging.

## 0.113.0

## 0.112.0

## 0.111.0

## 0.110.0

## 0.109.1

## 0.109.0

## 0.108.0

### Patch Changes

- 6421d65: A dev start skips work it did before. Main and preload are not bundled again while no module file they read, the config or the install changed (`node_modules/.vite/brock-build-reuse`), which saves 2 to 4 s on a warm start. A new worktree with the same lockfile copies the Vite dependency cache that another worktree made, from `~/.brock/cache/vite-deps`, so its first start skips the dependency optimizer. `launch` now runs the sync in its own process instead of a child, and the cold-start Tessera guide runs after the app is spawned instead of before. `brock sync --if-stale` on an app that is already in sync no longer loads the whole CLI or the app config: it checks a few file stamps and a record of the last brand icon copy, which takes well under a second. `brock sync`, `brock sync --check` and `brock build` behave as before.

## 0.107.1

## 0.107.0

### Patch Changes

- 4aeb198: A dev start does less work twice. The renderer dependency crawl is kept in `node_modules/.vite/brock-renderer-deps.json` and reused while no file it read changed, which saves about 1 to 2 s on a warm start and more on a cold disk. `brock sync --if-stale` now copies the brand icons that changed, so `launch` runs one Brock process before the dev server instead of two and no longer redraws the Setup splash, which only `brock package` needs.

## 0.106.2

## 0.106.1

## 0.106.0

### Patch Changes

- af32761: Add a cargo lane to `brock gate`. While a `Cargo.toml` with a `[workspace]` or `[package]` table sits at the repo root, the gate checks the Rust comments, then runs `cargo fmt --all -- --check`, `cargo clippy --workspace --all-targets` and `cargo test --workspace`, each reported like the other steps. Clippy runs with `-D warnings` and with the `too_many_lines` and `cognitive_complexity` lints on, held to 60 lines and a complexity of 10 by a `clippy.toml` that Brock applies when the repo has none of its own. The comment check fails any `//` or `/* */` comment in a `.rs` file with its `file:line`, and allows `///`, `//!` and a `// SAFETY:` line directly above `unsafe`. A missing cargo fails the lane with a clear message. `gate.cargo` turns the lane off (`enabled: false`), moves it (`path`) or adds clippy flags (`clippyArgs`). A repo with no Brock app can now run `brock gate`: it reads `gate` from `brock.workspace.mjs`, or runs the cargo lane alone when the root has a `Cargo.toml`.

## 0.105.0

### Minor Changes

- bfb285b: Worktree names can carry a prefix, so two coordination boards that share one checkout stop colliding. Set `worktrees: { prefix: 'web' }` in `defineWorkspace`, the `BROCK_WORKTREE_PREFIX` environment variable, or pass `--prefix` to `worktree create`. `--prefix` wins over the variable, and the variable over the config. `worktree create feat` then makes the folder `web-feat` on the branch `agent/web-feat`, and a name that already starts with the prefix is left as it is. Every worktree verb, `launch` and `pr` accept the name with or without the prefix, and still reach a worktree made before the prefix by its bare name. With no prefix nothing changes.

## 0.104.0

## 0.103.0

## 0.102.0

## 0.101.0

## 0.100.0

## 0.99.0

### Patch Changes

- 6ee68c2: `worktree refresh` no longer refuses a fresh worktree because of the files the setup writes itself. Untracked `CLAUDE.md`, `.ai-config.json`, `.mcp.json`, `.brock-port-slot` and `.user-data/` do not count as local changes, for `refresh`, `finish`, `remove` and the dirty warning of `pr push`. A tracked file with changes, or any other untracked file, still blocks.

## 0.98.0

## 0.97.2

## 0.97.1

### Patch Changes

- 5d73454: A visible instance launch now acts like a user launch. `--instance` and `--profile` only pick an identity, so a launch with just those no longer counts as an automation launch: `worktree launch <name> none --visible` shows the start-up prompts, the first-run tour, the dialogs and the folder questions, and the window is held on close like any app window. A hidden launch still passes `--no-focus` and stays automated. A named instance still takes no single-instance lock, writes no window state, no last profile and no Linux desktop entry. Upgrading: an app that relied on `--instance` alone to silence prompts must pass `--no-focus` or another automation flag too.

## 0.97.0

### Patch Changes

- 24c0c28: An app keeps its release notes in the `release-notes/` folder beside its `brock.config.ts`, as the scaffold and the app README say. Before, an app in `apps/desktop` of a workspace had `brock release` and `brock release-notes check` read the repo root instead. Now `brock release`, `brock release-notes check` and the generated workflows all read the app folder (`NOTES_DIR` is `apps/desktop/release-notes`). When the app folder has no `release-notes/` and the repo root has one, they read the root and print one line saying so, so a repo that moved its notes to the root keeps working. The generated workflows follow that choice, so run `brock sync` after moving the notes into the app folder. An app of several keeps its own folder only.

## 0.96.1

## 0.96.0

## 0.95.0

## 0.94.0

### Patch Changes

- ce11ef6: Catalog ranges that YAML cannot read plain are now quoted. `brock upgrade` wrote `>=0.58.0 <1` as the Tessera catalog value, and pnpm then failed on the app's `pnpm-workspace.yaml` with a line break error. The upgrade, `mergeCatalog` and the scaffolder now share one helper, `yamlScalar`, that quotes a value only when it needs it (`^1.2.3` stays plain). The catalog readers strip the quotes, so a quoted value round-trips. Upgrading from a Brock checkout now sets the Tessera catalog to the version that checkout is tested on, not to the wider peer range.

## 0.93.1

## 0.93.0

## 0.92.0

## 0.91.0

## 0.90.0

## 0.89.1

## 0.89.0

## 0.88.1

## 0.88.0

## 0.87.2

## 0.87.1

### Patch Changes

- b079114: Fix the duplicate copy of standards in a repo that is ahead of Brock. These packages asked for standards `^0.11`, so a repo on standards `^0.12` got two copies and `standards sync` failed with "Cannot redefine plugin". The range is now `>=0.11.0 <1`, so the one copy a repo installs satisfies every Brock package.

## 0.87.0

## 0.86.0

### Minor Changes

- 2bc3e29: Any repo with a `brock.workspace.mjs` can get its own command from brock-thread alone. brock-thread gains a `brock-thread` bin with `brock-thread link [--force]`, which installs the launcher `bin/<name>.mjs`, the `bin` entry and the `postinstall` for the workspace `name`, and `brock-thread <verb>` for the thread verbs. The launcher, its template, `installLauncher`, `launcherName` and `launcherSource` moved from brock-build to brock-thread, which brock-build now imports, so `adopt`, `create-brock` and `sync` write the same file as before. A repo that already has a command of that name, such as `tessera`, keeps it: `link` leaves its `package.json` alone and checks that its file forwards the thread verbs with `runThreadCli(argv)`, new in `@drizztdourden08/brock-thread/cli` beside `runThread` and `threadVerbNames`. It returns null for a word that is not a thread word, so the repo's own command handles it.

## 0.85.0

## 0.84.0

## 0.83.0

### Minor Changes

- 495cd91: The server app kind builds. `server` is a new platform in `targets`: `targets: ['server']` is a windowless app, `['desktop', 'server']` ships both. `server.entry` in brock.config.ts names the entry, default `server/main.ts`. `brock server build` bundles it with Vite SSR into `dist/server/main.mjs`, one Node file with every dependency inlined, the app's `build.aliases` and `build.define` applied, and `brock server dev` rebuilds on change and restarts it with `node --watch`; anything after `--` reaches the app. The bundle refuses an `electron` import and a native `.node` addon (and the `bindings` and `node-gyp-build` loaders) with a clear error. The helper bundle now calls the same Node bundle config, and its output is unchanged. `brock build` builds the server for a server app and both builds for a desktop plus server app, and `brock build --if-stale` checks `dist/server/main.mjs` and the `server` folder. A windowless app gets none of the Electron or renderer managed files (electron.vite.config.ts, electron-builder.config.cjs, the boot, handler, review, screen, widget, title bar, tour and start-up lists, the palette and the module lists but the manifest) and none of the installer or screen checks; `brock dev` on it points at `brock server dev`. The managed tsconfig.json now includes `server`, so every app's tsconfig changes on its next `brock sync`. In thread, `serverTarget({ app, userData, states })` is a launch target: dev runs `brock server dev`, `--prod` runs `brock build --if-stale` then `node dist/server/main.mjs --user-data=<dir>`, output piped, and only the state `none` unless a states hook is given.

## 0.82.0

## 0.81.0

## 0.80.0

## 0.79.0

## 0.78.0

## 0.77.0

## 0.76.0

## 0.75.0

## 0.74.1

## 0.74.0

## 0.73.0

## 0.72.0

## 0.71.1

## 0.71.0

## 0.70.0

## 0.69.0

## 0.68.6

## 0.68.5

## 0.68.4

## 0.68.3

## 0.68.2

## 0.68.1

## 0.68.0

## 0.67.0

## 0.66.0

## 0.65.0

## 0.64.0

## 0.63.0

## 0.62.0

## 0.61.0

## 0.60.1

## 0.60.0

## 0.59.0

## 0.58.0

## 0.57.0

## 0.56.0

## 0.55.0

## 0.54.0

## 0.53.0

## 0.52.1

## 0.52.0

## 0.51.1

## 0.51.0

## 0.50.0

## 0.49.0

## 0.48.0

## 0.47.0

## 0.46.0

## 0.45.1

## 0.45.0

### Patch Changes

- 63cb77f: A plugin that `brock.workspace.mjs` lists as an object (the imported `definePlugin` result) now loads once: discovery skips a declared `brock-plugin-*` package or a dot-folder plugin whose name matches a plugin already loaded, so its verbs and workflow steps are no longer counted twice.

## 0.44.0

## 0.43.0

## 0.42.0

## 0.41.0

## 0.40.0

## 0.39.0

### Minor Changes

- 472754d: An app adds its own steps to the managed CI and release workflows in `brock.config.ts`, `workflows.steps`, so `brock sync`, `brock build` and `platform add` keep them. Steps go in at fixed points: `ci.beforeInstall`, `ci.beforeBuild`, `ci.afterBuild` and `ci.beforeTest`, and `release.beforeInstall`, `release.beforePackage` and `release.afterPackage` (a file copied into `upload/` there ships with the release). A step takes `run` or `uses` (with `with`), `env`, `if`, `shell`, the repository `secrets` it reads (each set as an environment variable of the step), and `os` and `platforms` to keep it to some runners or platform jobs. Modules (`brock.workflows` in their manifest) and the repo command's plugins (`definePlugin({ workflows })`) add steps the same way, before the app's. `workflows: { ci: 'own' }` or `{ release: 'own' }` leaves that file to the app: `brock sync` stops writing it and `brock check` stops comparing it.
- bcd0321: In a repo of several apps the shared workspace `ci.yml` runs the steps of every app, in workspace order, each named `<app>: <step>`, a shell step with `working-directory` and `APP_DIR` set to its app, and the plugins' steps once. `workflows: { ci: 'own' }` in `brock.workspace.mjs` leaves that shared file to the repo; an app's own `workflows` setting covers only its own files. A `uses` step of the same action, version and inputs runs once per job, however many apps or modules declare it.

### Patch Changes

- cbe389d: The step table of `.brock/upgrade-report.md` lists every gate step the upgrade runs, `brock check` and `lint:md` included: a step after a failed one shows as not run, where the table stopped at the failure before.

## 0.38.0

### Patch Changes

- 3387134: Standards 0.9: list names that must keep their exact spelling in the prose allow list (they now pass the identifier rule too), and a test may assert the real text its app shows.

## 0.37.0

### Minor Changes

- 38244b2: A production launch reviews the current sources. `brock build --if-stale` builds only when `dist` is missing, half built or older than the app's sources (its own and those of the workspace packages it depends on), and `launch --prod` (with `--review` too) runs it first instead of reusing whatever `dist` holds.

### Patch Changes

- 38244b2: `<repo> upgrade` runs the documented gate in full, as CI does: `pnpm install --frozen-lockfile` and `brock check` in each app after the sync and the migrations, then `lint`, `typecheck`, `lint:md`, `structure` and `test` at the root and in each app, then `brock gate` in each app.

## 0.36.0

### Minor Changes

- 5a819b6: An app adds its own checks to the gate with `gate.scripts` in `brock.config.ts`: `package.json` scripts, taken from the app's `package.json` when it has the script, else from the workspace root's, and a script neither declares fails. `brock gate` runs them in order (after the C format check of `gate.clangFormat`), runs every step even after a failure, and exits 1 naming the ones that failed; an app that declares none passes. The managed CI `quality` job of each app (standalone or in a workspace) runs `brock gate` after the release note check, and `<repo> upgrade` runs it in each app after the gate scripts.
- b8f4eed: `<app> linux push` builds the Linux AppImage in a VirtualBox VM, or in WSL and copies it in, installs its desktop entry, pins it to the dock and launches it on the VM's desktop. `<app> linux doctor` checks the ssh client, VirtualBox, the VM and its state, key-only SSH access, the Guest Additions and the build tools, and `<app> linux init` writes this machine's `~/.brock/linux/<repo>.json` and prints the one-time VM steps. The machine file never holds a password: a password-like key stops the command and every ssh call runs with `BatchMode=yes`. `linux` in `brock.workspace.mjs` sets the app, the build command, the artifact folder, extra shared folders and the launch flags.
- 0aaabeb: Brock depends on `@drizztdourden08/standards` ^0.8.0, and `brock-thread` drops its copy of the release note checker for `@drizztdourden08/standards/release-notes`: `checkReleaseNote` is the standards function, and `checkNoteFile` runs its `checkRepoNotes` for the version named, so `brock release` and `brock release-notes check` also hold every newer note in the repo to the standard.
- b42b735: The release note standard reaches Brock: every release has `release-notes/v<version>.md` at the repo root, with a `# <Product> v<version>` title, a one-paragraph summary, `##` sections from a fixed list and plain-English bullets (`docs/release-notes.md` in `@drizztdourden08/standards` holds the rules; `docs/architecture.md` and `docs/app-structure.md` describe them for apps). `brock-thread` exports `checkReleaseNote(text, { version, product?, sections?, words? })` and `checkNoteFile({ rootDir, version, product?, sections? })`, and `brock release` refuses a note that does not pass before it dispatches.
- 1ba51ae: The review compares its screenshots with stored baselines. `--review --review-bless` stores each capture as `tests/baselines/<platform>/<capture>.png` in the app repo, named after its step without the number, and refuses while any other check of the run failed, naming them (`--force` blesses anyway); `--review --review-baselines` compares every capture with its baseline and fails the review on any differing pixel, a missing baseline, a size change or a baseline no capture used, with a diff image per failure under `diffs/` in the report folder and the results in a Baselines section of `report.md` and under `baselines` in `report.json`. `tests/baselines/baselines.json` takes a tolerance (share of pixels), a channel threshold and masks (rectangles or CSS selectors) for every capture or per capture, and any element with `data-review-mask` is masked; brock-core exports `REVIEW_MASK` to spread it. Brock masks the text it writes that changes on every run: the performance widget's values, the profiles' last-used time, the job dialog line and title bar status, the Storage page sizes and path, and the logs widget's time column. A baseline run pins device scale 1, software rendering on one raster thread, no LCD text, sRGB, reduced motion, no caret, the default window size, a fixed 1920 by 1080 area for cluster maximize and full screen, and no worktree instance name; each capture finishes running animations and waits for two equal captures in a row. `launch` gives a baseline run an emptied `.user-data-review` folder, and without `--target` launches the app whose folder it runs in. `review: { baselines: true }` in `brock.config.ts` makes the managed CI review job compare with the `linux` set on `ubuntu-24.04` under a fixed 1920x1080x24 xvfb screen, and adds a `bless` input that uploads a fresh set as the `review-baselines` artifact; in a workspace with several apps each app's `ci-<app>.yml` gets its own, with the artifact `review-baselines-<app>`.

  `cluster-fullscreen` has a built-in rule, a channel threshold of 8 with no pixel share, since Chromium rasterises its SVG icons and drop shadow slightly differently after the full screen resize; an app's own rule for it overrides it. The managed CI review job now uploads the report from `.user-data/Data/review/` at the repo root, where `launch` writes it, instead of `<app folder>/.user-data`, which found nothing for an app in a folder of a workspace; `brock sync` rewrites the line.

- 7fc554a: Each worktree has its own base branch, so a repo can run a whole migration on an integration branch while its main branch keeps moving. `worktree create --base <branch>` sets it and starts the worktree there; a `--from` that names an origin branch makes that branch the base unless `--base` says otherwise. The base is stored in git config as `branch.<branch>.brockBase`, so it follows the branch through `finish`, a resume and a rename, and goes with `git branch -D`. `refresh --rebase` rebases on it, `pr open` opens the PR into it, `pr status` says when the PR targets another branch, and `finish` and `remove` treat the branch as landed once its commits are on the base, then delete it instead of leaving it behind. `worktree base [name] [<new base>]` shows or changes it. A branch that another branch names as its base is never deleted with a worktree. A worktree made before this has no entry and keeps the workspace base; after a fresh clone, resuming a branch takes the base of its open PR.

### Patch Changes

- 34ef26d: The thread README lists `--skip-install` on `worktree create`: the worktree is added and provisioned with no `pnpm install`, for a thread that only writes a file such as a release note. A new page, `docs/launch-suite.md`, says how an app keeps its launch suite (`tests/launch-suite.md`, a numbered table of cases per group, each confirmed by the owner or from output, run in one pass in a fresh worktree), its kept end-to-end tests (`tests/e2e/<name>.e2e.ts`) and its coverage registry (`tests/COVERAGE.md`).
- e40fe59: Examples name no app of their own. `defineProduct`'s message for a file extension written with a dot gives `mypack` as its example, the package READMEs use neutral names (`my-app`, `api-token`, an `account` sign-in, `codegen:check` as a gate script), and the move steps in docs/upgrading-an-app.md are a general checklist.
- e40fe59: `worktree commit` and `pr open` no longer refuse a message that carries one app's commit hook marker. That marker meant something only in the repo whose hook reads it, so a repo that wants the refusal keeps it in its own hook. The attribution and co-author check stays.

## 0.35.0

## 0.34.0

### Patch Changes

- 08e0cd1: A dev launch (the review's included) leaves `dist/electron/main.js` without a built renderer, and a later `brock start` opened a blank window. `brock start` now spots that half build (no `dist/renderer/index.html`, or one older than main) and runs `brock build` first. `launchAppForTest` and `assertLaunchable` throw with the reason instead of opening a blank window, and `launch --prod` refuses with it.

## 0.33.0

## 0.32.1

## 0.32.0

## 0.31.0

## 0.30.0

## 0.29.1

## 0.29.0

## 0.28.1

## 0.28.0

## 0.27.0

## 0.26.0

## 0.25.0

## 0.24.1

## 0.24.0

## 0.23.0

## 0.22.0

### Patch Changes

- 73a287e: In a monorepo upgrade the gate skips an app's own script when the root script of the same name already runs it in every package (`pnpm -r <script>` with no `--filter`), so lint no longer runs twice.

## 0.21.1

## 0.21.0

## 0.20.0

## 0.19.0

## 0.18.0

### Minor Changes

- 70d80cf: Brock moves to Tessera ^0.16.1 and standards ^0.7.0, which Tessera 0.16's lint extension needs. Breaking: `BackTitle` and `BackTitleProps`, `titleBarMenu`, the `focus` option of `confirmAction` and the `ConfirmFocus` type are gone, replaced by Tessera's header Back buttons, title bar dropdowns and danger dialogs; migration `shell-workarounds-removed` lists each use. StackedBar comes from the primitives, the faint text colour is gone from Brock's styles, Brock's stylesheets name no Tessera internals, and the bug report fields take the full dialog width now that Field stops at 512 px.

## 0.17.1

### Patch Changes

- 1ebfc4c: `brock upgrade` finds the app in a monorepo: the root when it holds `brock.config.ts`, else every workspace package that does, such as `apps/desktop`. It bumps the Brock ranges of the root, of each app (with its `brock.version`) and of every other workspace package that names Brock, plus the Brock entries of the `pnpm-workspace.yaml` catalog, and runs `pnpm install` when any of them changed. `brock sync` and `brock migrate` run in each app, the gate scripts run at the root and in each app, and each app gets its own `.brock/upgrade-report.md`; every path is printed. Before, the upgrade stopped at "No brock.config.ts" in a repo whose app lives in a subfolder.
- 1ebfc4c: `brock upgrade` passes each app its own `--from` and `--tessera-from`: the app's `brock.version` and `brock.tessera`, else the root's, read in the main checkout so a resumed upgrade starts from the same versions. Before, it took the Tessera start from the root and skipped the app's pin.

## 0.17.0

## 0.16.0

### Minor Changes

- 7ef6122: `brock dev`, `build` (and so `package`), `start` and the repo command's `launch` run `brock sync` first when `.brock` is missing or older than its inputs (`brock.config.ts`, `package.json`, `src/screens`, `src/widgets`, `src/boot`, `electron/boot`), so a fresh checkout that ignores `.brock` launches. `dev` and `build` stop with a message naming the missing file when `src/main.tsx` imports a `.brock` file that does not exist, instead of starting a renderer that errors and hangs. `brock sync --if-stale` is the step `launch` runs.

### Patch Changes

- 55befe4: `<repo> upgrade` writes its report to `.brock/upgrade-report.md` in the worktree instead of the tracked root, still excluded from git through `.git/info/exclude`, and prints its path. The `pr open` hint names the new path.
- 7ef6122: `worktree create` and `upgrade` start the new worktree from the local base branch when it is ahead of `origin`, instead of the older `origin/<base>`. When the two have diverged they stop and say so; `--from <ref>` still picks the start by hand.

## 0.15.0

## 0.14.0

## 0.13.0

## 0.12.0

## 0.11.0

## 0.10.0

## 0.9.0

## 0.8.1

### Patch Changes

- 03dcade: Standards moved to 0.x: Brock depends on `@drizztdourden08/standards` ^0.6.0 and calls its shared workflows at `@v0`. The family never takes a major version; `standards sync --check` now rejects a changeset that asks for one.

## 0.8.0

### Patch Changes

- 98b5318: Take standards 1.0.5, which bans tool and vendor names in prose, strings and identifiers and skips every path git ignores. Every folder that needs ignoring is a dot-folder: the repo, the app template and `brock adopt` ignore them all with `.*/`, with a `!` line per tracked dot-folder. New `brock knip` runs knip with the git-ignored paths, so it works in a worktree inside a dot-folder; the lint and deadcode scripts use it. The thread CLI finds `tools/brock-plugin-*/index.mjs` inside any top-level dot-folder instead of two named folders, and the trailer check rejects co-author lines, "generated with/by" lines and the robot emoji without naming a tool.

## 0.7.1

## 0.7.0

## 0.6.1

## 0.6.0

## 0.5.0

## 0.4.0

## 0.3.0

## 0.2.0

### Minor Changes

- e19834d: `brock migrate` replays Tessera's `RENAMES.json` after the Brock migrations: each release after `--tessera-from` (new), else `package.json#brock.tessera` (new pin), else 0.3.0, up to the installed Tessera, plus `next` when Tessera is linked to main; then it pins `brock.tessera` to the installed version. `brock migrate --tessera-from <version>` alone replays only the renames. Custom properties are renamed as whole tokens, components only where a file imports them from Tessera (the import, JSX tags and references), classes in class lists and selectors with a name boundary and longer keys first, props and prop values on the Tessera component's JSX, and literals typed with a renamed Tessera type. A value that is a note, a removed export, and a longer class built from a renamed one become numbered to-dos in the migration report; an entry whose value is also a key of its release is skipped with a warning, so a second replay changes nothing. `brock upgrade` passes the Tessera version the worktree had before its install as `--tessera-from` when the app has no pin yet.

### Patch Changes

- 1f2ce71: `brock structure` and `brock prose` run the checks of `@drizztdourden08/standards`, with Brock's extension in `brock-build/standards.extension.mjs`: `brock.config.ts` marks an app, `build/installer` and `src/screens` keep their own checks, `<id>.task.ts` is a module file. Installing `brock-build` is enough for `standards structure` to load it. Breaking: the `brock.designSystem` flag is gone; list `@drizztdourden08/standards/extensions/usage-files` in `standards.config.mjs` instead. `brock adopt` and `create-brock` take `.npmrc`, `.jscpd.json` and the knip schema from the standards templates, and the generated `eslint.config.mjs` names the `react-app` preset. `brock-thread` checks PR text with the shared writing lists from standards.
- 374cf2f: `upgrade` moves the app's Tessera to the range brock-react asks for (its catalog entry or plain spec; a linked Tessera is left alone), so an app upgraded across a Tessera release installs the Tessera its new Brock was built on. brock-react's Tessera peer range is `^0.4.0`.

## 0.1.2

### Patch Changes

- @drizztdourden08/brock-lint-config@0.1.2

## 0.1.1

### Patch Changes

- 0a52cd7: The gaps the first Archipelia app found, now in Brock. `product.ports` gives each app a port block, each thread worktree a slot of its own and the dev server `strictPort`; `create-brock` writes the base. `brock adopt` writes the knip entries and the `.gitignore` lines for generated outputs. `brock check` and `brock sync` run per app at a workspace root. `launchAppForTest` from `brock-build/testing` starts the built app headless for app e2e tests. New helpers: `confirmAction`, `useNow`, `useCopyText`, `useKeyedGuard`, `redactSecrets` and `lanAddresses()` with the `network:lanAddresses` channel.
- 568c900: An app on another Windows drive than its linked Brock checkout keeps its links: `create-brock --local`, `brock add --local`, `brock adopt --local` and `upgrade --local` add `prefer-frozen-lockfile=false` to `.npmrc` (and `pnpm-lock.yaml text eol=lf` to `.gitattributes`) when a `link:` spec crosses drives, so later installs resolve the links instead of joining `X:/...` to the app folder.
- f6a334e: A scaffolded app is a git repository with its first commit, `launch main` runs the main checkout, and the closing steps name the app's own command.
- 8dec315: `launch` refreshes the app's brand logos first, so a fresh worktree reviews clean, and `worktree remove` retries a directory Windows still holds, like `finish`.
- 8498845: Platforms are separate ids (windows, macos, linux, android, web, with ios reserved) and bundles (desktop, mobile) in `targets`. Each one is a strategy with doctor checks, scaffold steps, CI and release jobs and secrets. `brock sync` composes `ci.yml` (lint, structure, tests and the headless review on Linux) and `release.yml` from them. create-brock asks for the platforms or takes `--platforms`; `platform add`, `remove` and `list`, `doctor` and `web build` are new commands. Android gets a Capacitor project in `mobile/android` with signing from the environment, `mobile build --release` and `mobile keystore`; Linux debs install module udev rules.
- d78f430: The release verb's source is tracked in the repo; the ignore rule for installer output no longer matches it.
- a8a87be: Apps update and ship the way Relic of the Past does. The update dialog no longer opens by itself: a found update shows as a badge on a version tag in the title bar, which modules reach through the new `RendererModule.titleBar` slot. `brock package` builds the app tree, the Windows installer with the app icon and a splash, and the Velopack update packages. `create-brock` and `brock adopt` write a release workflow that packages every platform and publishes to GitHub Releases with `release-notes/v<version>.md` as the body, and `brock release` dispatches it.
- 97496b7: Apps pin Brock once in `package.json#brock.version`, and sync, adopt and create-brock keep every Brock dependency on it. `brock migrate` runs the migrations Brock packages ship, and `<app> upgrade [version] [--check] [--no-review]` moves an app to a release in its own worktree, proves it with the gate and the headless review, and commits when green. Breaking: BrockApp no longer takes logoSrc or instanceLogoSrc (migration brock-app-logo-src), a non-boolean setting row needs a control (migration base-setting-controls), the built-in About menu entry replaces an app's own (migration menu-built-in-about), and .gitignore gains the files newer Brock generates (migration gitignore-generated-files).
- Updated dependencies [068a02d]
- Updated dependencies [b1fa12d]
- Updated dependencies [14c3674]
  - @drizztdourden08/brock-lint-config@0.1.1
