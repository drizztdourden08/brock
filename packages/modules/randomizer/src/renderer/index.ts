/* @layer renderer-shell @kind barrel */
import type { RendererModule } from '@drizztdourden08/brock-react';
import { AppTextProvider } from './app-text/AppTextProvider';
import { randomizerBucket } from './bucket/randomizer-bucket';
import { flushMarksBeforeQuit } from './lifecycle/flush-marks-before-quit';
import { stopSessionBeforeQuit } from './lifecycle/before-quit';
import { RANDOMIZER_LOG_CHANNELS } from './lifecycle/log-channels.constants';
import { randomizerLockCause } from './lock/randomizer-lock-cause';
import { randomizerMode } from './mode/randomizer-mode';
import { connectionStep } from './online/connection-step/connection.step';
import { randomizerOnlineMode } from './online/online-mode';
import { inventoryWidgets } from './inventory/inventory-widgets';
import { checksWidgets } from './tracker/checks-widgets';
import { randomizerProfileHooks } from './profile-hooks/randomizer-profile-hooks';
import { randomizerLayer } from '../text/randomizer-layer';
import { randomizerOptionsStep } from './wizard/randomizer-options.step';
import { randomizerStep } from './wizard/randomizer.step';

const randomizerRenderer: RendererModule = {
  id: 'randomizer',
  messages: [randomizerLayer],
  Provider: AppTextProvider,
  buckets: [randomizerBucket],
  profileModes: [randomizerMode, randomizerOnlineMode],
  lockCauses: [randomizerLockCause],
  profileWizardSteps: [randomizerStep, randomizerOptionsStep, connectionStep],
  profileHooks: randomizerProfileHooks,
  logChannels: RANDOMIZER_LOG_CHANNELS,
  widgets: [...checksWidgets, ...inventoryWidgets],
  beforeQuit: stopSessionBeforeQuit,
  onBeforeQuit: flushMarksBeforeQuit,
};

export default randomizerRenderer;
export { randomizerRenderer };
export { addRandomizerPages } from './bucket/add-randomizer-pages';
export type { RandomizerPage } from './bucket/randomizer-page.type';
export { RANDOMIZER_STEP_ID, OPTIONS_STEP_ID, RANDOMIZER_SLICE, OPTIONS_SLICE } from './wizard/wizard.constants';
export { CONNECTION_SLICE } from './online/connection-step/connection.constants';
export { launchConnect, launchesConnection, awaitLaunchConnection } from './launch-connect';
export type {
  ConnectionSignal,
  ConnectionVerdict,
  ConnectionWatch,
  LaunchConnectHost,
  LaunchLogLevel,
} from './launch-connect';
export { registerRandomizerGame } from './game-registry/register-randomizer-game';
export { defaultOptionTabs } from './options/behavior/default-option-tabs';
export { setRandomizerStreamerMode } from './streamer/set-randomizer-streamer-mode';
export { useStreamerMode } from './streamer/behavior/useStreamerMode';
export type { StreamerMode } from './streamer/streamer-mode.type';
export { useRandomizerGame } from './game-registry/behavior/useRandomizerGame';
export { useRandomizerSession } from './hooks/behavior/useRandomizerSession';
export { useTrackerFeed } from './tracker/hooks/behavior/useTrackerFeed';
export { useTrackerReading } from './tracker/hooks/behavior/useTrackerReading';
export { useTrackerMarks } from './tracker/marks/behavior/useTrackerMarks';
export { ChecksView } from './views/ChecksView';
export { useNetworkStatus } from './online/hooks/behavior/useNetworkStatus';
export { useRoomMessages } from './online/hooks/behavior/useRoomMessages';
export { useOnlineConnection } from './online/hooks/behavior/useOnlineConnection';
export { connectionStep };
export { NetworkView } from './views/NetworkView';
export { OnlineView } from './views/OnlineView';
export { LogsView } from './views/LogsView';
export { OptionsView } from './views/OptionsView';
export { RunView } from './views/RunView';
export { SpoilerView } from './views/SpoilerView';
export type { RegisterOptions } from './game-registry/register-options.type';
export type { ChecksPrefs, ChecksViewProps } from './views/ChecksView';
export type { TrackerFeedInput } from './tracker/feed/tracker-feed-state.type';
export { useOptionTab } from './options/behavior/useOptionTab';
export { RandomizerOptionRow } from './options/RandomizerOptionRow';
export type { RandomizerOptionRowProps } from './options/RandomizerOptionRow';
export { OptionGroupList } from './options/OptionGroupList';
export type { OptionGroupListProps } from './options/OptionGroupList';
export { OptionTabBody } from './options/OptionTabBody';
export type { OptionTabBodyProps } from './options/OptionTabBody';
export { UpcomingTabBody } from './options/UpcomingTabBody';
export type { UpcomingTabBodyProps } from './options/UpcomingTabBody';
export { PoolImpactCell } from './options/PoolImpactCell';
export type { ImpactCell, PoolImpactCellProps } from './options/PoolImpactCell';
export { SpriteTileSet } from './options/SpriteTileSet';
export type { SpriteTileItem, SpriteTileSetProps } from './options/SpriteTileSet';
export type { OptionGroupEntry } from './options/behavior/option-group-entry.type';
export { groupsOf } from './options/behavior/groups-of';
export { tagFor } from './options/behavior/tag-for';
export { randomizerReviewSections } from './options/review/randomizer-review-sections';
export { useRollProgress } from './profile-hooks/roll-progress';
export type { OptionTabModel, OptionTabItem } from './options/behavior/option-tab-model.type';
export {
  DashboardCard, PANEL_MIN_WIDTH, PlayerRow, StatTiles, formatTime, sessionToneOf, tallyOutOf, tallyTile,
} from './views/dashboard';
export type { DashboardCardProps, DashboardSpan, PlayerRowProps, RunTile, StatTilesProps, Tally, TileMeter } from './views/dashboard';
export { CheckToasts } from './views/CheckToasts';
export type { CheckToastsProps } from './views/CheckToasts';
export { DeliveryQueueIndicator } from './views/DeliveryQueueIndicator';
export type { DeliveryQueueIndicatorProps } from './views/DeliveryQueueIndicator';
export { useDeliveryQueue } from './views/DeliveryQueueIndicator/behavior/useDeliveryQueue';
export { ProfileRandomizerTab } from './profile-tab/ProfileRandomizerTab';
export type { ProfileRandomizerTabProps } from './profile-tab/ProfileRandomizerTab';
export * from './archipelia';
export { ArchipelagoFiles, ArchipelagoFilesSlot } from './views/ArchipelagoFiles';
export type { ArchipelagoFilesProps, ArchipelagoFilesSlotProps, ArchipelagoFilesSource, ArchipelagoPlayerFile } from './views/ArchipelagoFiles';
export { onlineSettingsSections } from './online-settings';
export { createLocalSessionFactory } from '../session/local/local-session-factory';
export { createOnlineSessionFactory } from '../session/online/create-online-session-factory';
export { useSessionStore } from '../session/store/behavior/useSessionStore';
export { startSession } from '../session/store/start-session';
export { stopActiveSession } from '../session/store/stop-active-session';
export { currentRun } from '../session/store/current-run';
export { readPlacement } from '../session/placement/read-placement';
export { writePlacement } from '../session/placement/write-placement';
export { gateRandomizerBoot } from '../session/boot/gate-randomizer-boot';
export { startSessionRuntime } from '../session/boot/start-session-runtime';
export { appRandomizerLog } from '../session/log/app-randomizer-log';
export {
  ArchipeliaConnection, ArchipeliaFields, buildLobbyFacts, lobbyConnectionFieldsOf, lobbyFormOfConnection, lobbyLineOf, lobbyRowChip,
  lobbyRowsOf, lobbyStatusLine, randomizerFactsOf,
} from './profile-tab/archipelia';
export type { ArchipeliaConnectionProps, ArchipeliaFieldsProps, LobbyForm, LobbyStatusLine } from './profile-tab/archipelia';
