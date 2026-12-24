---
'@drizztdourden08/brock-i18n': minor
'@drizztdourden08/brock-react': patch
---

The i18n module has a new option, `moduleOptions.i18n.fallback`. The default, `'system'`, keeps the current behaviour. With `'base'` an app starts in its base language until the user chooses one, and "Match the system" is stored as `'system'` so it stays apart from no choice. `LocaleSource.initial` now receives the product config.
