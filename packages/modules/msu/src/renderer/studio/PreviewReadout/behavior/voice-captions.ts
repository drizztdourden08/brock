/* @layer renderer-shell @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { shortName } from './short-name';
import { FADE_MARK, UNKNOWN_NAME } from './voice-captions.constants';
import type { ReportedVoice, VoiceCaption } from '../PreviewReadout.type';

const countByName = (voices: ReportedVoice[]): Map<string, number> => {
  const counts = new Map<string, number>();
  voices.forEach((voice) => {
    const name = voice.fileName ?? UNKNOWN_NAME;
    counts.set(name, (counts.get(name) ?? 0) + 1);
  });
  return counts;
};

const markRepeat = (voice: ReportedVoice, name: string, nth: number, t: I18n['t']): string =>
  (voice.fade !== null ? t(FADE_MARK[voice.fade.kind], { name }) : `${name} #${nth}`);

const voiceCaptions = (voices: ReportedVoice[], t: I18n['t']): VoiceCaption[] => {
  const counts = countByName(voices);
  const seen = new Map<string, number>();

  return voices.map((voice) => {
    const name = voice.fileName ?? UNKNOWN_NAME;
    const nth = (seen.get(name) ?? 0) + 1;
    seen.set(name, nth);
    const repeated = (counts.get(name) ?? 0) > 1;
    const short = shortName(name);
    return { caption: repeated ? markRepeat(voice, short, nth, t) : short, title: voice.fileName };
  });
};

export { voiceCaptions };
