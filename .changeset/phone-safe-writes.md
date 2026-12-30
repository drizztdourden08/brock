---
'@drizztdourden08/brock-react': patch
'@drizztdourden08/brock-core': patch
---

On a phone, a file is written beside the old one and swapped in when it is whole, so a read during a write or an app killed in the middle never finds an empty or half file. A JSON file that does not parse is read a second time first, is moved aside only once its copy holds the same bytes, and an empty one stays in place.
