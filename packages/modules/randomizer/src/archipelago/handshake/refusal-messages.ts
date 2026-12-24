/* @layer core @kind logic */
import { msg, type Message } from '@drizztdourden08/brock-core/i18n';

const refusalMessage = (code: string, name: string, game: string): Message => {
  switch (code) {
    case 'InvalidSlot':
      return msg('randomizer:notice.refused.no-player', { name });
    case 'InvalidGame':
      return msg('randomizer:notice.refused.other-game', { game, name });
    case 'IncompatibleVersion':
      return msg('randomizer:notice.refused.old-client');
    case 'InvalidPassword':
      return msg('randomizer:notice.refused.password');
    case 'InvalidItemsHandling':
      return msg('randomizer:notice.refused.settings');
    default:
      return msg('randomizer:notice.refused.code', { code });
  }
};

const refusalMessages = (codes: readonly string[], slotName: string, gameName: string): Message[] => {
  const messages = [...new Set(codes)].map((code) => refusalMessage(code, slotName, gameName));
  return messages.length > 0 ? messages : [msg('randomizer:notice.refused.plain')];
};

export { refusalMessages };
