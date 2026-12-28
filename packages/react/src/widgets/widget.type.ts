/* @layer renderer-shell @kind types */
import type { ComponentType, ReactNode } from 'react';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { Profile, ProductMenuGroup, WidgetWindowOpen } from '@drizztdourden08/brock-core';
import type { ExternalDrag, ScreenPoint, ToolbarLayout, WidgetDefinition, WidgetGates, WidgetLayout } from '@drizztdourden08/tessera/composites';
import type { SettingItemDef } from '../settings/settings.type';
import type { ShowRule } from '../screens/show/show.type';
import type { ScreenViews } from '../stores/screen-state.type';
import type { WidgetPrefs } from '../stores/widget-pref.type';
import type { LayoutPreset } from './layout-preset.type';
import type { WidgetFileDrop } from './widget-drop/widget-drop.type';

type WidgetPrefItem = SettingItemDef & { default?: unknown };

interface WidgetMenuPlacement {
  parent?: string;
  group?: ProductMenuGroup;
  order?: number;
  developer?: boolean;
}

interface WidgetDef extends WidgetDefinition {
  labelText?: Text;
  render: () => ReactNode;
  settings?: () => ReactNode;
  taskbar?: boolean;
  order?: number;
  defaultOpen?: boolean;
  context?: string;
  contexts?: readonly string[];
  when?: ShowRule;
  kit?: string;
  tools?: () => ReactNode;
  empty?: () => ReactNode;
  prefs?: readonly WidgetPrefItem[];
  menu?: WidgetMenuPlacement;
  drop?: WidgetFileDrop;
}

type WidgetInput = Pick<WidgetDef, 'id' | 'render'> & { label: Text } & Partial<Omit<WidgetDef, 'id' | 'label' | 'labelText' | 'render'>>;

type WidgetMeta = Partial<Omit<WidgetDef, 'id' | 'label' | 'labelText' | 'render' | 'settings' | 'tools' | 'empty'>> & { label?: Text; settings?: ComponentType; tools?: ComponentType; empty?: ComponentType };

interface WidgetFile {
  id: string;
  component: ComponentType;
  meta?: WidgetMeta;
}

interface WidgetLayoutState {
  definitions: readonly WidgetDef[];
  preset: LayoutPreset | null;
  layout: WidgetLayout;
  externalDrag: ExternalDrag | null;
  setDefinitions: (definitions: readonly WidgetDef[]) => void;
  setPreset: (preset: LayoutPreset | null) => void;
  reset: () => void;
  replace: (stored: unknown) => void;
  setLayout: (layout: WidgetLayout) => void;
  change: (fn: (layout: WidgetLayout) => WidgetLayout) => void;
  setExternalDrag: (drag: ExternalDrag | null) => void;
  open: (id: string) => void;
  close: (id: string) => void;
  toggle: (id: string) => void;
  popOut: (id: string) => void;
}

interface WidgetTitleState {
  titles: Record<string, string>;
  set: (id: string, text: string | null) => void;
}

interface FocusKeep {
  widgets: readonly string[];
  toolbars: readonly string[];
}

interface FocusModeState {
  on: boolean;
  keep: FocusKeep;
  saved: { widgets: WidgetLayout; toolbars: ToolbarLayout; kit: string | null } | null;
}

interface ForcedWidgetState {
  ids: string[];
  pending: string[];
}

interface WidgetRegistryState {
  registered: WidgetDef[];
  add: (definitions: readonly WidgetDef[]) => () => void;
  refresh: () => void;
}

interface WidgetRelayState {
  slices: Record<string, unknown>;
  receive: (kind: string, data: unknown) => void;
  append: (kind: string, items: readonly unknown[], limit: number) => void;
}

interface SettingsSlice {
  profile: Profile | null;
  settings: Record<string, unknown>;
}

interface WidgetRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface WidgetLayoutReading {
  layout: WidgetLayout;
  docked: string[];
  floating: string[];
  popped: string[];
  main: WidgetRect | null;
  rects: Record<string, WidgetRect>;
}

interface ProfileViews {
  widgetLayout?: unknown;
  widgetLayoutRevision?: unknown;
  widgetPrefs?: WidgetPrefs;
  widgetKits?: unknown;
  workspaces?: unknown;
  toolbarLayout?: unknown;
  screens?: ScreenViews;
  volume?: unknown;
}

interface ProfileViewsTake {
  found: boolean;
  taken: unknown[];
}

interface SharedStore<S> {
  getState: () => S;
  subscribe: (listener: (state: S, prev: S) => void) => () => void;
}

interface ShareOptions<S, T> {
  kind: string;
  pick: (state: S) => T;
  delay?: number;
}

type WidgetActionHandler = (data: unknown, widgetId: string) => void;

type WindowKind = { kind: 'main' } | { kind: 'widget'; id: string };

interface DockOrigin {
  pane: string;
  index: number;
}

interface PopOutRequest {
  layout: WidgetLayout;
  gates: WidgetGates<WidgetDef>;
  id: string;
  extra: Partial<WidgetWindowOpen>;
  point?: ScreenPoint;
}

interface LayoutHolder {
  layout: WidgetLayout;
  definitions: readonly WidgetDef[];
  change: (fn: (layout: WidgetLayout) => WidgetLayout) => void;
}

export type {
  DockOrigin, FocusKeep, FocusModeState, ForcedWidgetState, LayoutHolder, PopOutRequest, ProfileViews, ProfileViewsTake, SettingsSlice, ShareOptions, SharedStore, WidgetActionHandler, WidgetDef, WidgetFile, WidgetInput, WidgetMenuPlacement, WidgetMeta, WidgetPrefItem, WidgetLayoutReading, WidgetLayoutState, WidgetRegistryState, WidgetRelayState, WidgetTitleState, WindowKind,
};
