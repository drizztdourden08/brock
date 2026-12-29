/* @layer core @kind logic */
import type { ProgressGate } from './progress-gate.type';

const freshProgressGate = (): ProgressGate => ({ sentAt: Number.NEGATIVE_INFINITY, waiting: null, timer: null });

export { freshProgressGate };
