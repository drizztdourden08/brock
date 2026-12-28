/* @layer renderer-shell @kind test */
// @vitest-environment happy-dom
import { act, createElement } from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { WidgetManager, createDefaultLayout } from '@drizztdourden08/tessera/composites';
import type { WidgetLayout } from '@drizztdourden08/tessera/composites';
import { contexts } from '../src/contexts/contexts';
import { INITIAL_CONTEXTS } from '../src/contexts/contexts.constants';
import { useContextsStore } from '../src/contexts/useContextsStore';
import { defineWidget } from '../src/widgets/define-widget';
import { refreshWidgets } from '../src/widgets/refresh-widgets';
import { useAllWidgets } from '../src/widgets/useAllWidgets';
import { useContextSublabels } from '../src/widgets/WidgetHost/behavior/useContextSublabels';
import { useWidgetTitles } from '../src/widgets/WidgetHost/behavior/useWidgetTitles';
import type { WidgetDef } from '../src/widgets/widget.type';
import { drawInHost, undrawHost } from './draw-host';

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

const late = { popOut: false };

const checks: WidgetDef = {
  ...defineWidget({ id: 'checks', label: 'Checks', render: () => null, context: 'session' }),
  get popOut() {
    return late.popOut;
  },
};

const widgets = [checks];
const layout: WidgetLayout = { ...createDefaultLayout(), floating: [{ id: 'checks', x: 0, y: 0, width: 200, height: 120 }] };
const noop = (): undefined => undefined;

const Dock = () =>
  createElement(WidgetManager, {
    definitions: useWidgetTitles(useContextSublabels(useAllWidgets(widgets))), layout, onLayoutChange: noop, onPopOut: noop, contextActive: () => true, main: null, children: { checks: 'c' },
  });

const popOutButtons = (): number => document.querySelectorAll('button[aria-label^="Pop out"]').length;

afterEach(() => {
  undrawHost();
  late.popOut = false;
  useContextsStore.setState({ contexts: INITIAL_CONTEXTS });
});

describe('S1 a widget option a module sets after start', { tags: ['standard'] }, () => {
  it('shows Pop out after the refresh, on a widget whose labels were copied', () => {
    contexts.set('session', { active: true, label: 'Sunday run' });
    drawInHost(createElement(Dock));
    expect(popOutButtons()).toBe(0);
    late.popOut = true;
    act(refreshWidgets);
    expect(popOutButtons()).toBe(1);
  });
});
