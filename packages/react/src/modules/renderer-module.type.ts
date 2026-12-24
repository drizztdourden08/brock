/* @layer renderer-shell @kind types */
import type { ComponentType, ReactNode } from 'react';
import type { TitleBarActionDef } from '../title-bar/title-bar-action.type';
import type { MenuEntryDef } from '../menu/menu.type';
import type { SearchAction } from '../search/search.type';
import type { ModulePorts } from '../platform/platform.type';
import type { ScreenDef } from '../screens/screen.type';
import type { BucketEntry } from '../screens/conventions/screen-tree.type';
import type { BucketDef } from '../screens/conventions/screens-config.type';
import type { TabDef } from '../settings/settings.type';
import type { WidgetDef } from '../widgets/widget.type';
import type { WidgetKitDef } from '../widgets/kits/widget-kit.type';
import type { RendererBootTask } from '../boot/renderer-boot.type';
import type { BeforeQuit, OnBeforeQuit } from '../quit/quit.type';
import type { StartupPromptDef } from '../startup/startup.type';
import type { TourDef } from '../tours/tour.type';
import type { ToolbarDef } from '../toolbars/toolbar.type';
import type { VolumeSource } from '../volume/volume.type';
import type { CommandInput } from '../commands/command.type';
import type { ProfileStoreHooks } from '@drizztdourden08/brock-core';
import type { ProductConfig } from '@drizztdourden08/brock-core/product';
import type { Layer } from '@drizztdourden08/brock-core/i18n';
import type { ProfileModeDef } from '../profiles/modes/profile-mode.type';
import type { ProfileWizardStepDef } from '../profiles/wizard/profile-wizard-step.type';
import type { LockCauseProvider } from '../settings/lock-causes/lock-cause-provider.type';

type TitleBarActionHook = () => TitleBarActionDef | null;

type TitleBarActionSource = TitleBarActionDef | TitleBarActionHook;

type LocaleSource = {
  initial: (product: ProductConfig) => Promise<string>;
  set: (pref: string) => Promise<void>;
  subscribe: (listener: (tag: string) => void) => () => void;
};

interface ModuleBucket {
  bucket: BucketDef;
  entries: readonly BucketEntry[];
}

interface RendererModule {
  id: string;
  screens?: ScreenDef[];
  buckets?: readonly ModuleBucket[];
  settingsTabs?: TabDef<object>[];
  menu?: MenuEntryDef[];
  Provider?: ComponentType<{ children: ReactNode }>;
  titleBarActions?: TitleBarActionSource[];
  searchActions?: SearchAction[];
  widgets?: WidgetDef[];
  widgetKits?: WidgetKitDef[];
  ports?: ModulePorts;
  logChannels?: string[];
  bootTasks?: RendererBootTask[];
  beforeQuit?: BeforeQuit;
  onBeforeQuit?: OnBeforeQuit;
  tours?: readonly TourDef[];
  toolbars?: readonly ToolbarDef[];
  startupPrompts?: readonly StartupPromptDef[];
  volume?: VolumeSource;
  commands?: readonly CommandInput[];
  profileModes?: readonly ProfileModeDef[];
  profileWizardSteps?: readonly ProfileWizardStepDef[];
  lockCauses?: readonly LockCauseProvider[];
  profileHooks?: ProfileStoreHooks;
  messages?: readonly Layer[];
  i18n?: LocaleSource;
}

interface MergedModules {
  ids: string[];
  screens: ScreenDef[];
  buckets: ModuleBucket[];
  settingsTabs: TabDef<object>[];
  menu: MenuEntryDef[];
  providers: ComponentType<{ children: ReactNode }>[];
  titleBarActions: TitleBarActionSource[];
  searchActions: SearchAction[];
  widgets: WidgetDef[];
  widgetKits: WidgetKitDef[];
  ports: ModulePorts;
  logChannels: string[];
  bootTasks: RendererBootTask[];
  beforeQuit: BeforeQuit[];
  onBeforeQuit: OnBeforeQuit[];
  tours: TourDef[];
  toolbars: ToolbarDef[];
  startupPrompts: StartupPromptDef[];
  volume?: VolumeSource;
  commands: CommandInput[];
  profileModes: ProfileModeDef[];
  profileWizardSteps: ProfileWizardStepDef[];
  lockCauses: LockCauseProvider[];
  profileHooks: ProfileStoreHooks[];
  messages: Layer[];
  i18n?: LocaleSource;
}

export type { LocaleSource, MergedModules, ModuleBucket, RendererModule, TitleBarActionHook, TitleBarActionSource };
