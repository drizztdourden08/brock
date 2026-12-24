/* @layer core @kind types */
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { ApGameData, ApNetworkPlayer, ApNetworkSlot } from '../protocol/protocol.type';

interface GameNames {
  items: Map<number, string>;
  locations: Map<number, string>;
}

interface PlayerEntry {
  name: string;
  alias: string;
  game?: string;
}

interface NameTables {
  addGames(games: Record<string, ApGameData>): void;
  setPlayers(players: readonly ApNetworkPlayer[], team: number): void;
  setSlotInfo(slotInfo: Record<string, ApNetworkSlot>): void;
  playerName(slot: number): string;
  playerText(slot: number): Message | undefined;
  gameOf(slot: number): string | undefined;
  itemName(itemId: number, ownerSlot: number): string;
  itemText(itemId: number, ownerSlot: number): Message | undefined;
  locationName(locationId: number, finderSlot: number): string;
  locationText(locationId: number, finderSlot: number): Message | undefined;
  itemNameInGame(game: string, itemId: number): string | undefined;
}

type NameLookup = Omit<NameTables, 'addGames' | 'setPlayers' | 'setSlotInfo'>;

export type { GameNames, NameLookup, NameTables, PlayerEntry };
