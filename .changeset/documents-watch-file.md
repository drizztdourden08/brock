---
'@drizztdourden08/brock-core': patch
'@drizztdourden08/brock-electron': patch
'@drizztdourden08/brock-react': patch
---

The documents port has `watchFile(path, listener)`, which watches one granted file. An app now sees when another program rewrites, replaces or deletes the file it has open.
