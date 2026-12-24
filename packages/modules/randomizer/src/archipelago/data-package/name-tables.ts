/* @layer core @kind logic */
import { createNameLookup } from './name-lookup';
import type { GameNames, NameTables, PlayerEntry } from './name-tables.type';

const invert = (table: Record<string, number>): Map<number, string> =>
  new Map(Object.entries(table).map(([name, id]) => [id, name]));

const createNameTables = (): NameTables => {
  const games = new Map<string, GameNames>();
  const players = new Map<number, PlayerEntry>();

  return {
    ...createNameLookup(games, players),
    addGames(next) {
      for (const [game, data] of Object.entries(next)) {
        games.set(game, { items: invert(data.item_name_to_id), locations: invert(data.location_name_to_id) });
      }
    },
    setPlayers(list, team) {
      for (const player of list) {
        if (player.team !== team) continue;
        const previous = players.get(player.slot);
        players.set(player.slot, { name: player.name, alias: player.alias, game: previous?.game });
      }
    },
    setSlotInfo(slotInfo) {
      for (const [slotKey, info] of Object.entries(slotInfo)) {
        const slot = Number(slotKey);
        const previous = players.get(slot);
        players.set(slot, { name: previous?.name ?? info.name, alias: previous?.alias ?? info.name, game: info.game });
      }
    },
  };
};

export { createNameTables };
