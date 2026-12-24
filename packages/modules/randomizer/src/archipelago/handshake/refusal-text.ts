/* @layer core @kind logic */
import { englishOfTexts } from '../../text/english-of-texts';
import { refusalMessages } from './refusal-messages';

const refusalText = (codes: readonly string[], slotName: string, gameName: string): string =>
  englishOfTexts(refusalMessages(codes, slotName, gameName));

export { refusalText };
