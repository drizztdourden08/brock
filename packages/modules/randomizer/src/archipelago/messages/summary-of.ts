/* @layer core @kind logic */
import { noticeOfLine } from './notice-of-line';
import { SUMMARY_KEYS } from './notice-burst.constants';
import { PLAYER_TONES } from './notice-tones.constants';
import type { OnlineNotice } from './notice.type';

const summaryOf = (notice: OnlineNotice, count: number): OnlineNotice => {
  const { kind, counterpart } = notice;
  const [toPlayer, alone] = SUMMARY_KEYS[kind];
  const line = counterpart && toPlayer !== alone
    ? { message: { key: toPlayer, values: { count, player: counterpart } }, tones: PLAYER_TONES }
    : { message: { key: alone, values: { count } } };
  return noticeOfLine(kind, line, counterpart);
};

export { summaryOf };
