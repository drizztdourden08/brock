/* @layer renderer-shell @kind test */
import { afterEach, describe, expect, it } from 'vitest';
import { useWidgetRegistryStore } from '@drizztdourden08/brock-react';
import type { RandomizerGame } from '../src/contract/randomizer-game.type';
import { useRandomizerGameStore } from '../src/renderer/game-registry/behavior/useRandomizerGameStore';
import { registerRandomizerGame } from '../src/renderer/game-registry/register-randomizer-game';
import { checksWidgets } from '../src/renderer/tracker/checks-widgets';

const game = { id: 'toy', views: { checksWidget: { popOut: true } } } as RandomizerGame<unknown>;

afterEach(() => useRandomizerGameStore.setState({ game: null }));

describe('S1 the widgets of a game that registers after start', { tags: ['standard'] }, () => {
  it('tells the widget host to read the game options', () => {
    const seen: (boolean | undefined)[] = [];
    const stop = useWidgetRegistryStore.subscribe(() => seen.push(checksWidgets[0]?.popOut));
    registerRandomizerGame(game, { runtime: false });
    stop();
    expect(seen).toEqual([true]);
  });
});
