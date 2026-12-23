---
'@drizztdourden08/brock-build': patch
---

The CI review step gets `GITHUB_TOKEN`, so an app that calls the GitHub API during the headless review is not held to the anonymous rate limit. Run `brock sync` to write the new workflow.
