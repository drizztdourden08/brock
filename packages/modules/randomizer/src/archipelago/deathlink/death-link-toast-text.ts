/* @layer core @kind logic */
import { englishText } from '../../text/english-text';
import { deathLinkLine } from './death-link-line';
import type { DeathLinkToastText } from './death-link-toast-text.type';
import type { DeathLinkNotice } from './death-link.type';
import { oneLine } from './one-line';

const deathLinkToastText = (notice: DeathLinkNotice): DeathLinkToastText => {
  const name = notice.kind === 'sent' ? '' : notice.source;
  const line = deathLinkLine(notice);
  if (line === null) return { name, text: oneLine(notice.kind === 'sent' ? '' : notice.cause).slice(name.length) };
  const { key, values } = line.message;
  return { name, text: englishText({ key, values: { ...values, player: '' } }) };
};

export { deathLinkToastText };
