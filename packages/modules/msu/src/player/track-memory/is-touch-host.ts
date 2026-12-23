/* @layer core @kind logic */
import { TOUCH_QUERY } from './track-memory.constants';

const isTouchHost = (): boolean => typeof globalThis.matchMedia === 'function' && globalThis.matchMedia(TOUCH_QUERY).matches;

export { isTouchHost };
