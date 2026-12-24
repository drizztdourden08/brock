/* @layer core @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { NoticeKind } from './notice.type';

const BURST_LIMIT = 3;
const BURST_WINDOW_MS = 2000;
const MAX_VISIBLE = 5;

const SUMMARY_KEYS: Readonly<Record<NoticeKind, [MessageKey, MessageKey]>> = {
  itemReceived: ['randomizer:notice.many.received-from', 'randomizer:notice.many.received'],
  itemSent: ['randomizer:notice.many.sent-to', 'randomizer:notice.many.sent'],
  ownCheck: ['randomizer:notice.many.own-checks', 'randomizer:notice.many.own-checks'],
  otherCheck: ['randomizer:notice.many.other-checks', 'randomizer:notice.many.other-checks'],
  hintOwn: ['randomizer:notice.many.hints', 'randomizer:notice.many.hints'],
  hintOther: ['randomizer:notice.many.hints', 'randomizer:notice.many.hints'],
  connection: ['randomizer:notice.many.connections', 'randomizer:notice.many.connections'],
  join: ['randomizer:notice.many.joins', 'randomizer:notice.many.joins'],
  goal: ['randomizer:notice.many.goals', 'randomizer:notice.many.goals'],
  release: ['randomizer:notice.many.releases', 'randomizer:notice.many.releases'],
  deathLink: ['randomizer:notice.many.deaths', 'randomizer:notice.many.deaths'],
  chat: ['randomizer:notice.many.chats', 'randomizer:notice.many.chats'],
};

export { BURST_LIMIT, BURST_WINDOW_MS, MAX_VISIBLE, SUMMARY_KEYS };
