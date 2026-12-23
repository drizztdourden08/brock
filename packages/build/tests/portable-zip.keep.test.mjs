/* @layer tooling-scripts @kind test */
import { describe, expect, it } from 'vitest';
import { portableZipArgs } from '../src/packaging/portable-zip-args.mjs';
import { releaseNames } from '../src/packaging/release-names.mjs';

describe('K1 portable Windows zip', { tags: ['critical'] }, () => {
  it('is named after the artifact prefix', () => {
    expect(releaseNames('atlas-').portable).toBe('atlas-windows-portable.zip');
  });

  it('zips the entries of the unpacked folder, so the exe sits at the top', () => {
    expect(portableZipArgs('out.zip', 'win-unpacked', ['Atlas.exe', 'resources']))
      .toEqual(['-a', '-c', '-f', 'out.zip', '-C', 'win-unpacked', 'Atlas.exe', 'resources']);
  });
});
