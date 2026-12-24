/* @layer core @kind logic */
import type { Message, Text } from '@drizztdourden08/brock-core/i18n';
import type { NoticePart, NoticeText } from './notice.type';
import { VALUE_MARK } from './parts-of-line.constants';

const partsOfLine = (line: NoticeText, text: (value: Text) => string): NoticePart[] => {
  const { message, tones = {}, nested = {} } = line;
  const inner = Object.fromEntries(Object.entries(nested).map(([name, value]: [string, Message]) => [name, text(value)]));
  const marks = Object.keys(tones).map((name): [string, string] => [name, `${VALUE_MARK}${name}${VALUE_MARK}`]);
  const values = { ...message.values, ...inner, ...Object.fromEntries(marks) };
  return text({ key: message.key, values })
    .split(VALUE_MARK)
    .map((piece, position): NoticePart =>
      position % 2 === 0 ? { text: piece } : { text: String(inner[piece] ?? message.values?.[piece] ?? ''), tone: tones[piece] })
    .filter((part) => part.text !== '');
};

export { partsOfLine };
