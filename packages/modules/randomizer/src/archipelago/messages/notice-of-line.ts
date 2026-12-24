/* @layer core @kind logic */
import { englishText } from '../../text/english-text';
import { noticeOf } from './notice-of';
import type { NoticeKind, NoticeText, OnlineNotice } from './notice.type';
import { partsOfLine } from './parts-of-line';

const noticeOfLine = (kind: NoticeKind, line: NoticeText, counterpart?: string): OnlineNotice =>
  noticeOf(kind, partsOfLine(line, englishText), counterpart, [line]);

export { noticeOfLine };
