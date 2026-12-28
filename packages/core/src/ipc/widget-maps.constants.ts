/* @layer core @kind constants */
import type { WidgetEventContract, WidgetInvokeContract, WidgetSendContract } from './widget-contract.type';

const WIDGET_INVOKE_MAP = {
  popOutWidget: 'widget:popOut',
  listPoppedWidgets: 'widget:listPopped',
  setWidgetPin: 'widget:setPin',
  getWidgetWindowState: 'widget:getWindowState',
  reviewSetWidgetPref: 'review:setWidgetPref',
  reviewWidgetProbe: 'review:widgetProbe',
  reviewCaptureWidget: 'review:captureWidget',
  reviewCaptureGroup: 'review:captureGroup',
} as const satisfies Record<string, keyof WidgetInvokeContract>;

const WIDGET_SEND_MAP = {
  dockBackWidget: 'widget:dockBack',
  setWidgetSnap: 'widget:setSnap',
  setWidgetSync: 'widget:setSync',
  setWidgetFrame: 'widget:setFrame',
  publishWidgetSlice: 'widget:publish',
  subscribeWidgetRelay: 'widget:subscribe',
  setWidgetPrefs: 'widget:setPrefs',
  sendWidgetAction: 'widget:act',
  patchWidgetSettings: 'widget:patchSettings',
  advanceWidgetTour: 'widget:tourAdvance',
  openWidgetSetting: 'widget:openSetting',
} as const satisfies Record<string, keyof WidgetSendContract>;

const WIDGET_EVENT_MAP = {
  onWidgetRelay: 'widget:relay',
  onWidgetSnapshotRequest: 'widget:snapshotRequest',
  onWidgetClosed: 'widget:closed',
  onWidgetBounds: 'widget:bounds',
  onWidgetDragOver: 'widget:dragOver',
  onWidgetDropIn: 'widget:dropIn',
  onWidgetPopped: 'widget:popped',
  onWidgetFrame: 'widget:frame',
  onWidgetWindowState: 'widget:windowState',
  onWindowGuide: 'widget:guide',
  onWindowSquare: 'widget:square',
  onWidgetPrefs: 'widget:prefs',
  onWidgetAction: 'widget:action',
  onWidgetSettingsPatch: 'widget:settingsPatch',
  onWidgetTourAdvance: 'widget:tourAdvanced',
  onWidgetSettingTarget: 'widget:settingTarget',
  onReviewWidgetPref: 'review:widgetPref',
  onReviewWindows: 'review:windows',
} as const satisfies Record<string, keyof WidgetEventContract>;

export { WIDGET_EVENT_MAP, WIDGET_INVOKE_MAP, WIDGET_SEND_MAP };
