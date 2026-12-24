/* @layer core @kind types */
import type { Message } from '@drizztdourden08/brock-core/i18n';

type NoticeKind =
  | 'itemReceived'
  | 'itemSent'
  | 'ownCheck'
  | 'otherCheck'
  | 'hintOwn'
  | 'hintOther'
  | 'connection'
  | 'join'
  | 'goal'
  | 'release'
  | 'deathLink'
  | 'chat';

type NoticeTone = 'item' | 'player';

interface NoticePart {
  text: string;
  tone?: NoticeTone;
}

interface NoticeText {
  message: Message;
  tones?: Readonly<Record<string, NoticeTone>>;
  nested?: Readonly<Record<string, Message>>;
}

interface OnlineNotice {
  kind: NoticeKind;
  lines: readonly NoticeText[];
  text: string;
  parts: readonly NoticePart[];
  counterpart?: string;
}

export type { NoticeKind, NoticePart, NoticeText, NoticeTone, OnlineNotice };
