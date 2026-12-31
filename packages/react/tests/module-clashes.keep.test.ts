/* @layer renderer-shell @kind test */
import { describe, expect, it } from 'vitest';
import type { RendererModule } from '../src/modules/renderer-module.type';
import { withoutClashes } from '../src/modules/without-clashes';
import { defineScreen } from '../src/screens/define-screen';
import { APP_TREE, CONTROLLERS, MODULE_BUCKET } from './module-bucket-fixtures';

const screen = (id: string) => defineScreen({ id, title: id, icon: null, render: () => null });
const screenIds = (module: RendererModule) => module.screens?.map((kind) => kind.id);
const check = (modules: RendererModule[], screens = [screen('own')]) => withoutClashes(modules, { screenTree: APP_TREE, screens });

describe('K1 modules that clash', { tags: ['critical'] }, () => {
  it('gives back the same list when nothing clashes', () => {
    const modules = [{ id: 'pads', buckets: [MODULE_BUCKET] }, { id: 'extra', screens: [screen('extra')] }];
    expect(check(modules)).toEqual({ kept: modules, problems: [] });
    expect(check(modules).kept).toBe(modules);
  });

  it('keeps the first of two buckets with one id, and the rest of the later module', () => {
    const later = { id: 'copy', buckets: [MODULE_BUCKET], screens: [screen('copy')] };
    const { kept, problems } = check([{ id: 'pads', buckets: [MODULE_BUCKET] }, later]);
    expect(kept.map((module) => module.buckets?.length)).toEqual([1, 0]);
    expect(kept.slice(1).flatMap(screenIds)).toEqual(['copy']);
    expect(problems.map((problem) => problem.moduleId)).toEqual(['copy']);
    expect(problems[0]?.text).toContain('module bucket "controllers"');
  });

  it('leaves out a screen the app, its tree or an earlier module already has', () => {
    const { kept, problems } = check([{ id: 'one', screens: [screen('own'), screen('game'), screen('new')] }, { id: 'two', screens: [screen('new')] }]);
    expect(kept.map(screenIds)).toEqual([['new'], []]);
    expect(problems.map((problem) => problem.moduleId)).toEqual(['one', 'one', 'two']);
  });

  it('leaves out a bucket with an entry of another bucket, and one that cannot be built', () => {
    const stray = { bucket: CONTROLLERS, entries: [{ kind: 'custom' as const, bucket: 'elsewhere', id: 'x', component: () => null }] };
    const empty = { bucket: { ...CONTROLLERS, id: 'empty' }, entries: [] };
    const { kept, problems } = check([{ id: 'bad', buckets: [stray, empty] }, { id: 'pads', buckets: [MODULE_BUCKET] }]);
    expect(kept.map((module) => module.buckets?.length)).toEqual([0, 1]);
    expect(problems.map((problem) => problem.text)).toEqual([expect.stringContaining('names the bucket "elsewhere"'), expect.stringContaining('"empty" cannot be built')]);
  });
});
