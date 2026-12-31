---
'@drizztdourden08/brock-input': patch
---

The log no longer says `0 mappings` for a mapping file that is in use. It says the file is queued, and two seconds after SDL starts it gives the number of mappings SDL uses from it. A file that cannot be read is a warning. A mapping line the user added without a `platform:` field now also works after a restart.
