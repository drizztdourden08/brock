/* @layer core @kind logic */
import type { ProgressGate } from './progress-gate.type';

const clearProgressGate = (gate: ProgressGate): void => {
  if (gate.timer !== null) clearTimeout(gate.timer);
  gate.timer = null;
  gate.waiting = null;
};

export { clearProgressGate };
