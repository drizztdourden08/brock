/* @layer renderer-shell @kind component */
import { useText } from '@drizztdourden08/brock-react';
import { Text } from '@drizztdourden08/tessera/primitives';
import { partsOfNotice } from '../../../../../archipelago';
import { NOTICE_CLASSES } from '../../CheckToasts.constants';
import type { OnlineNoticeToastProps } from './OnlineNoticeToast.type';
import './OnlineNoticeToast.css';

const OnlineNoticeToast = ({ notice }: OnlineNoticeToastProps) => {
  const text = useText();
  return (
    <Text>
      {partsOfNotice(notice, text).map((part, position) => (
        <Text key={`${position}-${part.text}`} className={part.tone === undefined ? undefined : NOTICE_CLASSES[part.tone]}>{part.text}</Text>
      ))}
    </Text>
  );
};

export { OnlineNoticeToast };
