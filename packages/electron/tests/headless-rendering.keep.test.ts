/* @layer electron-main @kind test */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { app } from 'electron';
import { createAutomationFlags } from '@drizztdourden08/brock-core/automation';
import { pinHeadlessRendering } from '../src/main/window/pin-headless-rendering';

const switches = new Set<string>();

vi.mock('electron', () => ({
  app: {
    disableHardwareAcceleration: vi.fn(),
    commandLine: {
      hasSwitch: vi.fn((name: string) => switches.has(name)),
      appendSwitch: vi.fn((name: string) => { switches.add(name); }),
    },
  },
}));

const flags = createAutomationFlags();

beforeEach(() => {
  switches.clear();
  vi.mocked(app.disableHardwareAcceleration).mockClear();
  vi.mocked(app.commandLine.appendSwitch).mockClear();
});

const HIDDEN = ['electron', '.', '--no-focus', '--muted', '--review'];
const LOCAL = {};
const CI = { CI: 'true' };

const pin = (extra: string[] = [], env: NodeJS.ProcessEnv = LOCAL): void => {
  pinHeadlessRendering(flags, [...HIDDEN, ...extra], env);
};

const expectGpu = (): void => {
  expect(app.disableHardwareAcceleration).not.toHaveBeenCalled();
  expect(app.commandLine.appendSwitch).not.toHaveBeenCalled();
};

const expectSoftware = (): void => {
  expect(app.disableHardwareAcceleration).toHaveBeenCalledTimes(1);
  expect(app.commandLine.appendSwitch).toHaveBeenCalledWith('enable-unsafe-swiftshader');
};

describe('K1 rendering of a headless launch', { tags: ['critical'] }, () => {
  it('keeps the GPU in a hidden launch with no flag off CI', () => {
    pin();
    expectGpu();
  });

  it.each(['', 'false', '0'])('keeps the GPU when CI is "%s"', (value) => {
    pin([], { CI: value });
    expectGpu();
  });

  it('draws on SwiftShader when given --software', () => {
    pin(['--software']);
    expectSoftware();
  });

  it('draws on SwiftShader on a CI host', () => {
    pin([], CI);
    expectSoftware();
  });

  it('keeps the GPU on a CI host given --gpu', () => {
    pin(['--gpu'], CI);
    expectGpu();
  });

  it('lets --software win over --gpu', () => {
    pin(['--gpu', '--software']);
    expectSoftware();
  });

  it('appends the SwiftShader switch once when two pins ask for it', () => {
    pin(['--software']);
    pin(['--software']);
    expect(app.commandLine.appendSwitch).toHaveBeenCalledTimes(1);
  });

  it('leaves a shown launch untouched', () => {
    pinHeadlessRendering(flags, ['electron', '.', '--software'], CI);
    expectGpu();
  });
});
