/* @layer core @kind constants */
import type { NoticeTone } from './notice.type';

const ITEM_TONES: Readonly<Record<string, NoticeTone>> = { item: 'item' };
const PLAYER_TONES: Readonly<Record<string, NoticeTone>> = { player: 'player' };
const ITEM_PLAYER_TONES: Readonly<Record<string, NoticeTone>> = { item: 'item', player: 'player' };
const ITEM_PLAYERS_TONES: Readonly<Record<string, NoticeTone>> = { item: 'item', player: 'player', other: 'player' };

export { ITEM_PLAYERS_TONES, ITEM_PLAYER_TONES, ITEM_TONES, PLAYER_TONES };
