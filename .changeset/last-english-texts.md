---
'@drizztdourden08/brock-display': patch
'@drizztdourden08/brock-electron': patch
'@drizztdourden08/brock-input': patch
'@drizztdourden08/brock-react': patch
---

The last plain English texts are message keys an app can translate. The notice for settings that were not saved uses `brock-shell:settings.saveFailed` and `settings.saveFailedUnknown`. The file filters of the open and save dialogs use `brock-main:dialog.filter.all`, `dialog.filter.files` and `storage.filter.zip`. The errors of a custom ratio use `display:ratio.error.whole`, `ratio.error.tall` and `ratio.error.wide`, so the `error` of `validateCustomRatio` is now a `Text` to pass through `text()`. The empty Controllers page uses the existing `input:pads.none`.
