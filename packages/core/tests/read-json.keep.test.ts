/* @layer core @kind test */
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { FileStore } from '../src/platform/ports/file-store.type';
import { readJson } from '../src/storage/read-json';

const textStore = (initial: Record<string, string>): { files: FileStore; disk: Map<string, string> } => {
  const disk = new Map(Object.entries(initial));
  const files = {
    readText: (path: string) => Promise.resolve(disk.get(path) ?? null),
    readBytes: (path: string) => Promise.resolve(disk.has(path) ? new TextEncoder().encode(disk.get(path)) : null),
    writeBytes: (path: string, data: Uint8Array) => Promise.resolve(void disk.set(path, new TextDecoder().decode(data))),
    remove: (path: string) => Promise.resolve(void disk.delete(path)),
  } as Partial<FileStore> as FileStore;
  return { files, disk };
};

afterEach(() => {
  vi.restoreAllMocks();
});

describe('K5 readJson on broken text', { tags: ['critical'] }, () => {
  it('returns the fallback, logs once and keeps the bad text beside the path', async () => {
    const logged = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const { files, disk } = textStore({ 'config.json': '{"theme": "da' });
    expect(await readJson(files, 'config.json', { theme: 'light' })).toEqual({ theme: 'light' });
    expect(logged).toHaveBeenCalledTimes(1);
    expect(String(logged.mock.calls[0]?.[0])).toContain('config.json');
    expect(disk.has('config.json')).toBe(false);
    const kept = [...disk.entries()].filter(([name]) => name.startsWith('config.json.corrupt-'));
    expect(kept.map(([, text]) => text)).toEqual(['{"theme": "da']);
  });

  it('leaves an empty file where it is', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const { files, disk } = textStore({ 'config.json': '' });
    expect(await readJson(files, 'config.json', 7)).toBe(7);
    expect([...disk.entries()]).toEqual([['config.json', '']]);
  });

  it('uses the file when a second read finds it whole', async () => {
    const { files, disk } = textStore({ 'config.json': '{"a":1}' });
    files.readText = () => Promise.resolve('');
    expect(await readJson(files, 'config.json', null)).toEqual({ a: 1 });
    expect([...disk.keys()]).toEqual(['config.json']);
  });

  it('keeps the file when its copy does not hold the same bytes', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const { files, disk } = textStore({ 'config.json': '{"a' });
    files.writeBytes = (path) => Promise.resolve(void disk.set(path, ''));
    expect(await readJson(files, 'config.json', 7)).toBe(7);
    expect(disk.get('config.json')).toBe('{"a');
  });

  it('stays quiet for a missing file and for good JSON', async () => {
    const logged = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const { files, disk } = textStore({ 'good.json': '﻿{"a":1}' });
    expect(await readJson(files, 'missing.json', 7)).toBe(7);
    expect(await readJson(files, 'good.json', null)).toEqual({ a: 1 });
    expect(logged).not.toHaveBeenCalled();
    expect([...disk.keys()]).toEqual(['good.json']);
  });
});
