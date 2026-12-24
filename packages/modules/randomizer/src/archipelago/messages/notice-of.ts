/* @layer core @kind logic */
import type { NoticeKind, NoticePart, NoticeText, OnlineNotice } from './notice.type';

const noticeOf = (
  kind: NoticeKind,
  parts: readonly NoticePart[],
  counterpart?: string,
  lines: readonly NoticeText[] = [],
): OnlineNotice => ({
  kind,
  lines,
  text: parts.map((part) => part.text).join(''),
  parts,
  ...(counterpart === undefined ? {} : { counterpart }),
});

export { noticeOf };
