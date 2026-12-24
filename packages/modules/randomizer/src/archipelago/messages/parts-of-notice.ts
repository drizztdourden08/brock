/* @layer core @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { NoticePart, OnlineNotice } from './notice.type';
import { partsOfLine } from './parts-of-line';

const partsOfNotice = (notice: OnlineNotice, text: (value: Text) => string): readonly NoticePart[] => {
  if (notice.lines.length === 0) return notice.parts;
  return notice.lines.flatMap((line, position) => [...(position === 0 ? [] : [{ text: ' ' }]), ...partsOfLine(line, text)]);
};

export { partsOfNotice };
