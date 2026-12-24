/* @layer renderer-lib @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { LayoutFamily } from '../controller-families/controller-families.type';
import type { FamilyOverlay } from './pad-overlay.type';

const LEFT_STICK = msg('input:overlay.leftStick');
const RIGHT_STICK = msg('input:overlay.rightStick');
const DPAD = msg('input:overlay.dpad');
const SHARE = msg('input:overlay.share');
const START = msg('input:overlay.start');

const XBOX_OVERLAY: FamilyOverlay = {
  variant: 'offset',
  slots: [
    { anchor: 'face.south', kind: 'button', glyph: 'xbox-a', label: 'A' },
    { anchor: 'face.east', kind: 'button', glyph: 'xbox-b', label: 'B' },
    { anchor: 'face.west', kind: 'button', glyph: 'xbox-x', label: 'X' },
    { anchor: 'face.north', kind: 'button', glyph: 'xbox-y', label: 'Y' },
    { anchor: 'shoulder.left', kind: 'button', glyph: 'xbox-lb', label: 'LB' },
    { anchor: 'shoulder.right', kind: 'button', glyph: 'xbox-rb', label: 'RB' },
    { anchor: 'trigger.left', kind: 'analog', glyph: 'xbox-lt', label: 'LT' },
    { anchor: 'trigger.right', kind: 'analog', glyph: 'xbox-rt', label: 'RT' },
    { anchor: 'stick.left', kind: 'stick', glyph: 'xbox-stick-l', label: LEFT_STICK },
    { anchor: 'stick.right', kind: 'stick', glyph: 'xbox-stick-r', label: RIGHT_STICK },
    { anchor: 'dpad.up', kind: 'dpad', glyph: '', label: DPAD },
    { anchor: 'meta.view', kind: 'button', glyph: 'xbox-view', label: msg('input:overlay.view') },
    { anchor: 'meta.menu', kind: 'button', glyph: 'xbox-menu', label: msg('input:overlay.menu') },
    { anchor: 'meta.guide', kind: 'button', glyph: 'xbox-guide', label: 'Xbox' },
    { anchor: 'meta.capture', kind: 'button', glyph: 'xbox-share', label: SHARE },
  ],
};

const PLAYSTATION_OVERLAY: FamilyOverlay = {
  variant: 'symmetric',
  slots: [
    { anchor: 'face.south', kind: 'button', glyph: 'ps-cross', label: msg('input:overlay.cross') },
    { anchor: 'face.east', kind: 'button', glyph: 'ps-circle', label: msg('input:overlay.circle') },
    { anchor: 'face.west', kind: 'button', glyph: 'ps-square', label: msg('input:overlay.square') },
    { anchor: 'face.north', kind: 'button', glyph: 'ps-triangle', label: msg('input:overlay.triangle') },
    { anchor: 'shoulder.left', kind: 'button', glyph: 'ps-l1', label: 'L1' },
    { anchor: 'shoulder.right', kind: 'button', glyph: 'ps-r1', label: 'R1' },
    { anchor: 'trigger.left', kind: 'analog', glyph: 'ps-l2', label: 'L2' },
    { anchor: 'trigger.right', kind: 'analog', glyph: 'ps-r2', label: 'R2' },
    { anchor: 'stick.left', kind: 'stick', glyph: 'generic-stick', label: LEFT_STICK },
    { anchor: 'stick.right', kind: 'stick', glyph: 'generic-stick', label: RIGHT_STICK },
    { anchor: 'dpad.up', kind: 'dpad', glyph: '', label: DPAD },
    { anchor: 'meta.view', kind: 'button', glyph: 'ps-create', label: SHARE },
    { anchor: 'meta.menu', kind: 'button', glyph: 'ps-options', label: msg('input:overlay.options') },
    { anchor: 'meta.guide', kind: 'button', glyph: 'generic-btn-circle', label: 'PS' },
    { anchor: 'meta.capture', kind: 'button', glyph: 'generic-btn', label: msg('input:overlay.mute') },
  ],
};

const NINTENDO_OVERLAY: FamilyOverlay = {
  variant: 'nintendo',
  slots: [
    { anchor: 'face.south', kind: 'button', glyph: 'switch-b', label: 'B' },
    { anchor: 'face.east', kind: 'button', glyph: 'switch-a', label: 'A' },
    { anchor: 'face.west', kind: 'button', glyph: 'switch-y', label: 'Y' },
    { anchor: 'face.north', kind: 'button', glyph: 'switch-x', label: 'X' },
    { anchor: 'shoulder.left', kind: 'button', glyph: 'switch-l', label: 'L' },
    { anchor: 'shoulder.right', kind: 'button', glyph: 'switch-r', label: 'R' },
    { anchor: 'trigger.left', kind: 'analog', glyph: 'switch-zl', label: 'ZL' },
    { anchor: 'trigger.right', kind: 'analog', glyph: 'switch-zr', label: 'ZR' },
    { anchor: 'stick.left', kind: 'stick', glyph: 'switch-stick-l', label: LEFT_STICK },
    { anchor: 'stick.right', kind: 'stick', glyph: 'switch-stick-r', label: RIGHT_STICK },
    { anchor: 'dpad.up', kind: 'dpad', glyph: '', label: DPAD },
    { anchor: 'meta.view', kind: 'button', glyph: 'switch-minus', label: msg('input:overlay.minus') },
    { anchor: 'meta.menu', kind: 'button', glyph: 'switch-plus', label: msg('input:overlay.plus') },
    { anchor: 'meta.guide', kind: 'button', glyph: 'switch-home', label: msg('input:overlay.home') },
    { anchor: 'meta.capture', kind: 'button', glyph: 'switch-capture', label: msg('input:overlay.capture') },
  ],
};

const GENERIC_OVERLAY: FamilyOverlay = {
  variant: 'offset',
  slots: [
    { anchor: 'face.south', kind: 'button', glyph: 'generic-btn-circle', label: 'S' },
    { anchor: 'face.east', kind: 'button', glyph: 'generic-btn-circle', label: 'E' },
    { anchor: 'face.west', kind: 'button', glyph: 'generic-btn-circle', label: 'W' },
    { anchor: 'face.north', kind: 'button', glyph: 'generic-btn-circle', label: 'N' },
    { anchor: 'shoulder.left', kind: 'button', glyph: 'generic-trigger-a', label: 'LB' },
    { anchor: 'shoulder.right', kind: 'button', glyph: 'generic-trigger-b', label: 'RB' },
    { anchor: 'trigger.left', kind: 'analog', glyph: 'generic-trigger-a', label: 'LT' },
    { anchor: 'trigger.right', kind: 'analog', glyph: 'generic-trigger-b', label: 'RT' },
    { anchor: 'stick.left', kind: 'stick', glyph: 'generic-stick', label: LEFT_STICK },
    { anchor: 'stick.right', kind: 'stick', glyph: 'generic-stick', label: RIGHT_STICK },
    { anchor: 'dpad.up', kind: 'dpad', glyph: '', label: DPAD },
    { anchor: 'meta.view', kind: 'button', glyph: 'generic-btn', label: msg('input:overlay.back') },
    { anchor: 'meta.menu', kind: 'button', glyph: 'generic-btn', label: START },
    { anchor: 'meta.guide', kind: 'button', glyph: 'generic-btn-circle', label: msg('input:overlay.guide') },
    { anchor: 'meta.capture', kind: 'button', glyph: 'generic-btn', label: msg('input:overlay.extra', { number: 1 }) },
  ],
};

const SNES_OVERLAY: FamilyOverlay = {
  variant: 'pad',
  slots: [
    { anchor: 'face.south', kind: 'button', glyph: 'snes-b', label: 'B' },
    { anchor: 'face.east', kind: 'button', glyph: 'snes-a', label: 'A' },
    { anchor: 'face.west', kind: 'button', glyph: 'snes-y', label: 'Y' },
    { anchor: 'face.north', kind: 'button', glyph: 'snes-x', label: 'X' },
    { anchor: 'shoulder.left', kind: 'button', glyph: 'snes-l', label: 'L' },
    { anchor: 'shoulder.right', kind: 'button', glyph: 'snes-r', label: 'R' },
    { anchor: 'dpad.up', kind: 'dpad', glyph: '', label: DPAD },
    { anchor: 'meta.view', kind: 'button', glyph: 'snes-select', label: msg('input:overlay.select') },
    { anchor: 'meta.menu', kind: 'button', glyph: 'snes-start', label: START },
  ],
};

const FAMILY_OVERLAYS: Readonly<Record<LayoutFamily, FamilyOverlay>> = {
  xbox: XBOX_OVERLAY,
  playstation: PLAYSTATION_OVERLAY,
  nintendo: NINTENDO_OVERLAY,
  generic: GENERIC_OVERLAY,
  snes: SNES_OVERLAY,
};

export { FAMILY_OVERLAYS };
