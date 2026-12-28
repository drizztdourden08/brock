/* @layer tooling-scripts @kind test */
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { requireUdev } from '../ensure-addon/require-udev.mjs';

let buildDir = '';

const configured = (line: string) => {
  const dir = join(buildDir, 'include-config-release', 'build_config');
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'SDL_build_config.h'), `#define HAVE_LIBUSB 1\n${line}\n`);
};

beforeEach(() => { buildDir = mkdtempSync(join(tmpdir(), 'require-udev-')); });
afterEach(() => { rmSync(buildDir, { recursive: true, force: true }); });

describe('K1 the Linux SDL build needs udev', { tags: ['critical'] }, () => {
  it('stops when SDL was configured without udev', () => {
    configured('/* #undef HAVE_LIBUDEV_H */');
    expect(() => requireUdev(buildDir, 'linux')).toThrow('libudev-dev');
  });

  it('stops when SDL left no config to read', () => {
    expect(() => requireUdev(buildDir, 'linux')).toThrow('libudev-dev');
  });

  it('goes on when SDL found udev', () => {
    configured('#define HAVE_LIBUDEV_H 1');
    expect(() => requireUdev(buildDir, 'linux')).not.toThrow();
  });

  it('asks nothing of the other systems', () => {
    expect(() => requireUdev(buildDir, 'win32')).not.toThrow();
  });
});
