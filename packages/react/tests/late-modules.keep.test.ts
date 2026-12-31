/* @layer renderer-shell @kind test */
// @vitest-environment happy-dom
import { act, createElement, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import type { Root } from 'react-dom/client';
import { defineProduct } from '@drizztdourden08/brock-core/product';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BrockApp } from '../src/app/BrockApp/BrockApp';
import type { BrockAppProps } from '../src/app/BrockApp/BrockApp.type';
import { useBootStore } from '../src/boot/useBootStore';
import { listCommands } from '../src/commands/list-commands';
import { useCommandStore } from '../src/commands/useCommandStore';
import { getAppLog } from '../src/log/get-app-log';
import type { RendererModule } from '../src/modules/renderer-module.type';
import { nav } from '../src/navigation/nav';
import { useNavigationStore } from '../src/navigation/useNavigationStore';
import { buildScreenTree } from '../src/screens/conventions/build-screen-tree';
import { defineScreen } from '../src/screens/define-screen';
import { useHookedActionsStore } from '../src/title-bar/useHookedActionsStore';
import { MODULE_BUCKET, MODULE_MENU } from './module-bucket-fixtures';

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

const TIMES = 200;
const mounts: string[] = [];

const counted = (name: string) => () => {
  useEffect(() => {
    mounts.push(`+${name}`);
    return () => { mounts.push(`-${name}`); };
  }, []);
  return createElement('p', { id: name }, name);
};

const useStartAction = () => {
  const [id] = useState('start-action');
  return { id, label: 'Start action', icon: 'star' as const, onSelect: () => undefined };
};

const useLateAction = () => {
  const [id] = useState('late-action');
  useEffect(() => undefined, []);
  return { id, label: 'Late action', icon: 'star' as const, onSelect: () => undefined };
};

const StartProvider = (props: { children: ReactNode }) => {
  useEffect(() => { mounts.push('+provider'); }, []);
  return props.children;
};

const START: RendererModule = { id: 'start', Provider: StartProvider, titleBarActions: [useStartAction] };

const LATE: RendererModule = {
  id: 'late',
  buckets: [MODULE_BUCKET],
  screens: [defineScreen({ id: 'late-screen', title: 'Late screen', icon: null, requiresProfile: false, render: () => null })],
  menu: [MODULE_MENU],
  settingsTabs: [{ id: 'late-tab', label: 'Late tab', navIcon: null, group: 'Late', sections: () => [] }],
  widgets: [{ id: 'late-widget', label: 'Late widget', defaultVisibility: 'context-only', defaultSide: 'right', defaultDockedSize: 200, defaultFloatingSize: { width: 200, height: 200 }, render: () => null }],
  commands: [{ id: 'late.command', label: 'Late command', run: () => undefined }],
  toolbars: [{ id: 'late-bar', label: 'Late bar', defaultSide: 'top', render: () => null }],
  searchActions: [{ id: 'late-search', label: 'Late search', run: () => undefined }],
  titleBarActions: [useLateAction],
};

const TREE = buildScreenTree(
  {
    buckets: [
      { id: 'game', title: 'Game', icon: 'house', menu: 'entry', requiresProfile: false },
      { id: 'app', title: 'App', icon: 'house', menu: 'entry', requiresProfile: false },
    ],
    home: 'game',
    settings: { bucket: 'app' },
  },
  [{ kind: 'base', id: 'stage', component: counted('base'), meta: { requiresProfile: false } }, { kind: 'page', bucket: 'app', id: 'about', component: counted('about') }, { kind: 'page', bucket: 'game', id: 'overview', component: counted('page') }],
);

const PROPS: BrockAppProps<object> = {
  product: defineProduct({ id: 'demo', name: 'Demo', appId: 'com.example.demo', ports: { base: 35800 }, description: 'A test app.', author: { name: 'tester', email: 'tester@example.com' } }),
  settings: { defaults: {} },
  screenTree: TREE,
  toolbarPlacement: 'widgets',
  background: createElement(counted('background')),
};

let root: Root | null = null;

const show = async (props: Partial<BrockAppProps<object>>): Promise<void> => {
  await act(() => Promise.resolve(root?.render(createElement(BrockApp, { ...PROPS, ...props }))));
};

const partsNow = () => ({
  commands: listCommands(useCommandStore.getState()).filter((command) => command.id === 'late.command').length,
  actions: [...useHookedActionsStore.getState().actions.values()].map((action) => action?.id),
});

beforeEach(async () => {
  Object.defineProperty(document, 'fonts', { configurable: true, value: { ready: Promise.resolve(), load: () => Promise.resolve([]), check: () => true } });
  root = createRoot(document.body.appendChild(document.createElement('div')));
  await show({ modules: [START] });
  await act(async () => { await vi.waitFor(() => expect(useBootStore.getState().phase).toBe('ready')); });
  await act(() => Promise.resolve(nav.open('game/overview')));
});

afterEach(() => {
  act(() => root?.unmount());
  useNavigationStore.getState().restore(null);
  document.body.innerHTML = '';
  mounts.length = 0;
});

describe('K1 a module that comes and goes while the app runs', { tags: ['critical'] }, () => {
  it('adds and removes its parts 200 times and remounts nothing else', async () => {
    expect(mounts).toEqual(expect.arrayContaining(['+provider', '+background', '+base', '+page']));
    const before = [...mounts];
    await show({ modules: [START, LATE] });
    expect(partsNow()).toEqual({ commands: 1, actions: ['start-action', 'late-action'] });
    for (let round = 0; round < TIMES; round += 1) {
      await show({ modules: [START, LATE] });
      await show({ modules: [START] });
    }
    expect(mounts).toEqual(before);
    expect(partsNow()).toEqual({ commands: 0, actions: ['start-action'] });
  }, 60_000);

  it('ignores a Provider that comes later and says so once', async () => {
    const before = [...mounts];
    const log = vi.spyOn(getAppLog(), 'log');
    const late = { ...LATE, Provider: StartProvider, bootTasks: [] };
    await show({ modules: [START, late] });
    await show({ modules: [START] });
    await show({ modules: [START, late] });
    expect(mounts).toEqual(before);
    const said = log.mock.calls.filter(([, text]) => text.includes('came after the start'));
    expect(said).toEqual([['app', expect.stringContaining('Provider, bootTasks'), 'warn']]);
  });
});

describe('K2 a module that clashes while the app runs', { tags: ['critical'] }, () => {
  it('leaves the app as it was, and calls back once each time the module comes', async () => {
    const before = [...mounts];
    const onModuleProblem = vi.fn();
    const bad: RendererModule = { id: 'bad', buckets: [{ bucket: { ...MODULE_BUCKET.bucket, id: 'game' }, entries: MODULE_BUCKET.entries.map((entry) => ({ ...entry, bucket: 'game' })) }] };
    await show({ modules: [START, bad], onModuleProblem });
    await show({ modules: [START, bad], onModuleProblem });
    expect(onModuleProblem.mock.calls).toEqual([['bad', expect.stringContaining('module bucket "game"')]]);
    await show({ modules: [START], onModuleProblem });
    await show({ modules: [START, bad], onModuleProblem });
    expect(onModuleProblem).toHaveBeenCalledTimes(2);
    expect(mounts).toEqual(before);
  });
});
