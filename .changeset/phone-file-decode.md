---
'@drizztdourden08/brock-react': patch
---

On phones, decoding a file read through the native bridge no longer runs a callback for every byte, which blocked the app for about a tenth of a second on a 2 MB file.
