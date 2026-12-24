/* @layer core @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { englishText } from '../../text/english-text';
import { SERVER_NAME, SERVER_SLOT } from './name-tables.constants';
import type { GameNames, NameLookup, PlayerEntry } from './name-tables.type';

const createNameLookup = (games: ReadonlyMap<string, GameNames>, players: ReadonlyMap<number, PlayerEntry>): NameLookup => {
  const namesOfSlot = (slot: number): GameNames | undefined => {
    const game = players.get(slot)?.game;
    return game === undefined ? undefined : games.get(game);
  };

  const lookup: NameLookup = {
    playerText(slot) {
      if (slot === SERVER_SLOT) return SERVER_NAME;
      return players.has(slot) ? undefined : msg('randomizer:name.player', { slot: String(slot) });
    },
    playerName(slot) {
      const fallback = lookup.playerText(slot);
      if (fallback !== undefined) return englishText(fallback);
      const entry = players.get(slot);
      return entry ? entry.alias || entry.name : '';
    },
    gameOf(slot) {
      return players.get(slot)?.game;
    },
    itemText(itemId, ownerSlot) {
      return namesOfSlot(ownerSlot)?.items.has(itemId) ? undefined : msg('randomizer:name.item', { id: String(itemId) });
    },
    itemName(itemId, ownerSlot) {
      return namesOfSlot(ownerSlot)?.items.get(itemId) ?? englishText(msg('randomizer:name.item', { id: String(itemId) }));
    },
    locationText(locationId, finderSlot) {
      return namesOfSlot(finderSlot)?.locations.has(locationId) ? undefined : msg('randomizer:name.location', { id: String(locationId) });
    },
    locationName(locationId, finderSlot) {
      return namesOfSlot(finderSlot)?.locations.get(locationId) ?? englishText(msg('randomizer:name.location', { id: String(locationId) }));
    },
    itemNameInGame(game, itemId) {
      return games.get(game)?.items.get(itemId);
    },
  };
  return lookup;
};

export { createNameLookup };
