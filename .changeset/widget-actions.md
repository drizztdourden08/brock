---
'@drizztdourden08/brock-core': patch
'@drizztdourden08/brock-electron': patch
'@drizztdourden08/brock-react': patch
---

A button in a popped out widget can now act on the app. Call `sendWidgetAction` in the widget and register `handleWidgetAction` in the main window. `subscribeWidgetSlice` reads a shared widget slice outside React.
