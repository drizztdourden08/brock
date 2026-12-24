/* @layer core @kind logic */
import { msg, type Message } from '@drizztdourden08/brock-core/i18n';
import type { ConnectionState } from '../network/network-status.type';
import { englishOfTexts } from '../../text/english-of-texts';
import { textsOf } from '../../text/texts-of';
import type { ConnectionUpdate } from './connection-notices.type';
import { noticeOf } from './notice-of';
import { noticeOfLine } from './notice-of-line';
import { PLAYER_TONES } from './notice-tones.constants';
import type { OnlineNotice } from './notice.type';

const plainNotice = (message: Message): OnlineNotice => noticeOfLine('connection', { message });

const connectedNotice = (slotName: string, everConnected: boolean): OnlineNotice =>
  everConnected
    ? plainNotice(msg('randomizer:notice.connection.reconnected'))
    : noticeOfLine('connection', { message: msg('randomizer:notice.connection.connected', { player: slotName }), tones: PLAYER_TONES });

const reconnectingNotice = (lost: boolean): OnlineNotice =>
  plainNotice(lost ? msg('randomizer:notice.connection.lost') : msg('randomizer:notice.connection.retrying'));

const endedNotice = (error: ConnectionUpdate['error']): OnlineNotice => {
  if (!error) return plainNotice(msg('randomizer:notice.connection.ended'));
  const messages = textsOf(error).filter((value) => typeof value !== 'string');
  const lines = messages.length === textsOf(error).length ? messages.map((message) => ({ message })) : [];
  return noticeOf('connection', [{ text: englishOfTexts(error) }], undefined, lines);
};

const noticeOfChange = (from: ConnectionState, update: ConnectionUpdate, everConnected: boolean): OnlineNotice | null => {
  const { state, error, slotName = '' } = update;
  switch (state) {
    case 'connected':
      return connectedNotice(slotName, everConnected);
    case 'reconnecting':
      return reconnectingNotice(from === 'connected' || everConnected);
    case 'refused':
    case 'closed':
      return endedNotice(error);
    case 'idle':
    case 'connecting':
      return null;
  }
};

const createConnectionNotices = (emit: (notice: OnlineNotice) => void): ((update: ConnectionUpdate) => void) => {
  let last: ConnectionState = 'idle';
  let everConnected = false;
  return (update) => {
    const { state } = update;
    if (state === last) return;
    const notice = noticeOfChange(last, update, everConnected);
    last = state;
    const sessionBoundary = state === 'connected' || state === 'idle';
    if (sessionBoundary) everConnected = state === 'connected';
    if (notice !== null) emit(notice);
  };
};

export { createConnectionNotices };
