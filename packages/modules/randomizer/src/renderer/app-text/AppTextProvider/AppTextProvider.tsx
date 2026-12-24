/* @layer renderer-shell @kind component */
import { useLayoutEffect } from 'react';
import { useText } from '@drizztdourden08/brock-react';
import { APP_TEXT } from '../../../text/app-text.constants';
import type { AppTextProviderProps } from './AppTextProvider.type';

const AppTextProvider = ({ children }: AppTextProviderProps) => {
  const text = useText();
  useLayoutEffect(() => {
    APP_TEXT.current = text;
  }, [text]);
  return <>{children}</>;
};

export { AppTextProvider };
