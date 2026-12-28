---
'@drizztdourden08/brock-build': minor
---

An app can build more renderer pages: list the HTML files in `build.pages` of `brock.config.ts`, such as `['src/stream/index.html']`. `electron.vite.config.ts` stays the managed one, so `brock sync` and `brock package` keep the pages.
