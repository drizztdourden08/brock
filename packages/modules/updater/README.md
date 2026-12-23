<!-- @layer docs @kind doc -->
# brock-updater

Self-update through Velopack. The module runs the Velopack startup hooks, checks the product's GitHub releases, lists every installable version, downloads the chosen one with progress, and hands the swap to Velopack. The renderer side adds a "Check for updates" menu entry, the UpdateDialog and an "Update available" badge in the title bar.

## Where updates come from

The feed is the product's `repo` in `brock.config.ts`. Without a `repo` the module is inert: nothing is checked, the menu entry stays, and the dialog says the app has no update source.

| Input | Effect |
|---|---|
| `product.repo` | `github.com/<owner>/<name>` releases, tagged `v<version>` |
| `<ENV_PREFIX>_UPDATE_API_ORIGIN` | Reads the release list from another origin, a fixture server. A dev run then checks and lists like a packaged build. |
| `--update-source=<dir>` | Velopack reads packed releases from a local folder in place of GitHub. |
| channel | `win`, `osx` or `linux` by platform, or `product.updateChannel` when set. The picker reads `releases.<channel>.json` from every listed release and keeps each release's own entries. |

A build that Velopack did not install (a dev run, a portable copy) cannot apply an update. A packaged build still checks, and its dialog sends the user to the release page.

## What it stores

| Path under `Data/` | Holds |
|---|---|
| `updater/prefs.json` | `{ allowPrerelease }`, off by default. It is app wide, not per profile. |

## Install

Every app `create-brock` makes starts with it: the template lists `updater` in `modules`, and its `package.json` declares the module and `velopack`. An older app adds it with:

```sh
brock add updater
```

`velopack` loads from `node_modules` at runtime, so the app declares it too. The manifest lists it under `peers`, and both `create-brock` and `brock add updater` add it to the app.

`brock sync` then imports the module on all three sides. The preload adds `window.api.updater`:

```ts
window.api.updater.capabilities()           // { hasSource, canCheck, canInstall }
window.api.updater.getVersion()
window.api.updater.check()                  // UpdateInfo | null
window.api.updater.getAvailable()
window.api.updater.listVersions()           // VersionOption[], newest first
window.api.updater.apply(version | null)    // null takes the newest
window.api.updater.openReleasePage(version | null)
window.api.updater.getPrefs()
window.api.updater.setPrefs({ allowPrerelease })
window.api.updater.installSize()            // bytes on disk, or null outside an install
window.api.updater.onUpdateAvailable((info) => ...)
window.api.updater.onDownloadProgress(({ percent }) => ...)
```

`onUpToDate`, `onDownloadComplete` and `onError` complete the events.

## Main side

`onBoot` runs `VelopackApp.build().run()` before anything else in `bootstrapApp`, because an install, update or uninstall hook may exit or restart the process. The first check runs 5 s after the window opens and is skipped on a headless automation launch.

The product's `protocols` and `fileAssociations` are written under `HKCU\Software\Classes` after install and after each update, and removed before uninstall, ahead of any app hook; an app with neither keeps the hooks as given.

An app that needs more of the Velopack fast callbacks builds its own module and passes it in place of the synced one:

```ts
import { createUpdaterMain } from '@drizztdourden08/brock-updater/main';

const updater = createUpdaterMain({
  hooks: { afterInstall: registerFiles, afterUpdate: registerFiles, beforeUninstall: unregisterFiles },
  channel: 'beta',
  firstCheckDelayMs: 10_000,
});
```

`hooks` also takes `beforeUpdate`, `firstRun` and `restarted`. `channel` sets Velopack's `ExplicitChannel` and wins over `product.updateChannel`.

## Turning updates off with an environment variable

A third party launcher often updates the app itself. `offWhenEnv` names environment variables. When any of them holds a non-empty value other than `0`, the updater never checks, downloads or installs, and Velopack does not apply a pending update at startup. The capabilities report `canCheck: false` and `canInstall: false`, so the dialog says updates are unavailable and nothing is offered.

For RecompLauncher, the app builds its own module and passes it in place of the synced one. The launcher starts the app with `RECOMPLAUNCHER=1`.

```ts
const updater = createUpdaterMain({ offWhenEnv: ['RECOMPLAUNCHER'] });

bootstrapApp(product, {
  modules: mainModules.map((module) => (module.id === updater.id ? updater : module)),
});
```

The swap goes in the app's own `electron/main.ts`, where `mainModules` comes from `.brock/modules.main`.

## Install size

The module measures the installed app on disk, so the app never computes it: the Velopack install folder on Windows (the one holding `Update.exe` and `current/`), the `.app` bundle on macOS, the AppImage file on Linux. `installSize()` returns it in bytes, measured once per run, and `null` for a dev run or any copy outside those places.

On Windows it also writes the size to the app's uninstall entry, `HKCU\Software\Microsoft\Windows\CurrentVersion\Uninstall\<product.id>`, as `EstimatedSize` in kilobytes. Windows Settings only reads a `REG_DWORD` there, and Velopack writes another type, so Installed apps showed no size. The write runs once per launch after the first check delay, only when the key already exists and its value differs; it never creates the key. `createUpdaterMain({ installSize: false })` turns it off.

## Versions and deltas

Every row in the picker carries a plan: the base release and the ordered deltas that walk from the installed version to the target. The size shown and the bytes fetched both come from that plan. A downgrade, a reinstall, a missing delta or a chain longer than 10 falls back to the full package.

## Renderer side

The module's `Provider` connects the store and mounts the UpdateDialog.

A host that cannot update itself shows no updater at all: no menu entry, no title bar action and no dialog. That is a host whose platform reports `capabilities.selfUpdate: false` (the web build and Android) or one without the module's preload bridge. `useSelfUpdateHost()` and `selfUpdateHost(capabilities?)` give the same answer to app code. A desktop dev run or portable copy is still a self-update host: it checks, and its dialog sends the user to the release page.

The updater never interrupts. The startup check is silent, and the dialog opens only when the user asks for it:

| Where | What it does |
|---|---|
| Menu entry | "Check for updates", above Credits and About, runs a check and opens the dialog. |
| Title bar action | `useUpdateAction`, contributed through `RendererModule.titleBarActions`: Check for updates as a `status` action. The bar shows an "Update available" pill only while a found update waits; it pulses and opens the dialog. The hamburger always lists Check for updates, with "Update available" as its subtitle while an update waits, in place of the menu entry of the same key. The title bar carries no version tag. |
| Dialog | The found version or "is the latest", the pre-release toggle and version picker, the release notes of the chosen version, the download progress, and a footnote with the bug report button. Escape closes it. |

`useUpdateAction` is exported too, for an app that draws its own title bar; it returns `null` on a host without self-update. `UpdateBadge` is gone (0.16.0): the title bar status action replaced it, and the `update-badge-removed` migration turns an import of it into a to-do. `useUpdaterStore` holds the state for an app that wants its own badge or button:

```tsx
const status = useUpdaterStore((s) => s.status);            // idle, checking, available, downloading, ready, error
const checkAndOpen = useUpdaterStore((s) => s.checkAndOpen);
```

### A notice for a version

`setUpdateNotice(notice)` puts the app's own content in the dialog for the version the user is about to install, above its release notes: a warning that an update resets some data, a note on what to do after a downgrade. `notice` is either a map from version to content, or a function that gets `{ version, currentVersion, action, prerelease, releaseNotes, release }` (`action` is `update`, `reinstall` or `downgrade`) and returns content or nothing. `release` is the GitHub release of that version, or `null` when the updater could not read it: `{ tag, name, url, publishedAt, prerelease, assets }`, each asset `{ name, url, size, contentType }`, so a notice can depend on a file the release carries (a migration guide, a format manifest) and on the version. `UpdateInfo` and `VersionOption` carry the same `release`. A string shows as a warning callout; any other node is drawn as given. It returns the undo, and `setUpdateNotice(null)` clears it.

```tsx
import { setUpdateNotice } from '@drizztdourden08/brock-updater/renderer';

setUpdateNotice({ '2.0.0': 'This update resets your layout to the default.' });

setUpdateNotice(({ version, currentVersion }) =>
  version.startsWith('3.') && !currentVersion.startsWith('3.') ? <Callout tone="info">Version 3 moves your data to a new folder.</Callout> : null);

setUpdateNotice(({ release }) =>
  release?.assets.some((asset) => asset.name === 'data-format-change.md') ? 'This version changes the format of your saved files. Back them up first.' : null);
```

Release notes show in brock-react's `ReleaseNotesPanel` with `markdown` on: drawn as formatted markdown by Tessera's `Markdown` primitive once the installed Tessera exports it, as text that keeps its line breaks until then. Links open in the browser.

## Pre-releases

A release published with `prerelease` is marked a pre-release on GitHub. The module asks the GitHub release list for pre-releases only while `allowPrerelease` is on, the dialog's pre-release toggle, off by default. Users who never turn it on are not offered a pre-release, on any channel: the channel names the platform feed (`releases.win.json`), not the stability. A pre-release that is newer than the latest stable release is offered to those who turned it on, and the next stable release reaches everyone.

A check answers from the version list, not from Velopack's check, which looks at a single GitHub release: the update is the first listed version newer than the installed one, and the same row backs the "Update available" badge and the install. Each release's `releases.<channel>.json` holds only the packages that existed when it was packed, so the list reads every listed release's own feed and keeps that release's entries. A pre-release published before a newer stable hotfix stays listed and is still offered. A feed that fails to load drops only its own release; the list fails only when every feed read fails, and a check then reports the error.

## Shipping updates

`brock package` builds what this module reads: electron-builder makes the app tree, and `vpk pack` turns it into the update package, a delta against the previous release, the `releases.<channel>.json` feed and, on Windows, the small installer with its `install.json` (plus the full setup on a `--full` release). The release workflow that `create-brock` and `brock adopt` write runs it on each platform and uploads the result to the GitHub release, with `release-notes/v<version>.md` as the body and the downloads below it. The note also travels inside the package (`--releaseNotes`, read back as `NotesMarkdown`), which is how the dialog shows it. Every version needs its note, and the workflow checks it with `brock release-notes check` before it tags. `docs/architecture.md` has the full sequence.

On Windows the installer people download is built from the same config. The downloader window takes its colours from Tessera's dark theme, the gradient from the look, and the mark from `public/logos/mark.svg`. Velopack's Setup shows a splash drawn from the same gradient, mark and name. `product.installer` sets the install scope, the shortcuts, launch after install, an optional licence and the folder name. `brock package --render-installer` writes the downloader screens and the Setup splash to `release/installer-preview/` so you can check them without installing.
