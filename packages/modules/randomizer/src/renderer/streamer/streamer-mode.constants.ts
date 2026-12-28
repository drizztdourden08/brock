/* @layer renderer-shell @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';

const HIDDEN_TEXT = msg('randomizer:streamer.hidden');

const SEED_HIDDEN_TEXT = msg('randomizer:streamer.seedHidden');

const SECRET_PATTERNS: readonly RegExp[] = [
  /\b(?:wss?|https?):\/\/[^\s,;)"']+/gi,
  /\b(?:localhost|(?:\d{1,3}\.){3}\d{1,3}|(?:[a-z0-9-]+\.)+[a-z]{2,}):\d{2,5}\b/gi,
  /(?<=\bseed )(?=[^\s,)]*\d)[^\s,)]+/gi,
  /(?<=\blobby ")[^"]+(?=")/gi,
];

export { HIDDEN_TEXT, SECRET_PATTERNS, SEED_HIDDEN_TEXT };
