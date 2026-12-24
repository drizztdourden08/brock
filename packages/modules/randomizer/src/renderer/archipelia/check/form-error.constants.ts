/* @layer renderer-shell @kind constants */
import { msg, type Message } from '@drizztdourden08/brock-core/i18n';
import type { FormLabels } from './form-labels.type';

const unverifiedText = (shortName: string): Message => msg('randomizer:lobby.error.untrusted-app', { app: shortName });

const FORM_ERRORS: Readonly<Record<string, Message>> = {
  'lobby-not-found': msg('randomizer:lobby.error.not-found'),
  'lobby-closed': msg('randomizer:lobby.error.closed'),
  'lobby-locked': msg('randomizer:lobby.error.locked'),
  'lobby-full': msg('randomizer:lobby.error.full'),
  'refused': msg('randomizer:lobby.error.refused'),
  'slot-name-taken': msg('randomizer:lobby.error.name-taken'),
  'seat-unavailable': msg('randomizer:lobby.error.seat-taken'),
};

const labelledErrorsOf = ({ game, shortName }: FormLabels): Readonly<Record<string, Message>> => ({
  'game-not-allowed': msg('randomizer:lobby.error.game-not-allowed', { game }),
  'trust-failed': unverifiedText(shortName),
  'client-revoked': unverifiedText(shortName),
  'unlisted-not-allowed': unverifiedText(shortName),
});

const NOT_LISTED = msg('randomizer:lobby.error.not-listed');

const noBuildsIndexText = (shortName: string): Message => msg('randomizer:lobby.error.no-builds-index', { app: shortName });

const UNREACHABLE_CODES: readonly string[] = ['connection-failed', 'connection-lost', 'timeout', 'closed'];

export { FORM_ERRORS, NOT_LISTED, UNREACHABLE_CODES, labelledErrorsOf, noBuildsIndexText };
