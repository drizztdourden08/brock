/* @layer core @kind logic */
import type { EventRow } from '@drizztdourden08/archipelia-lobby-protocol';

const follows = (events: EventRow[], rows: EventRow[]): boolean =>
  rows.every((row, index) => row.number > ((rows[index - 1] ?? events.at(-1))?.number ?? Number.NEGATIVE_INFINITY));

const mergeEvents = (events: EventRow[], rows: EventRow[]): EventRow[] => {
  if (follows(events, rows)) return [...events, ...rows];
  const byNumber = new Map([...events, ...rows].map((row) => [row.number, row]));
  return [...byNumber.values()].sort((first, second) => first.number - second.number);
};

export { mergeEvents };
