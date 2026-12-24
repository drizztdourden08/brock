/* @layer renderer-shell @kind constants */
const MAX_CAPTION = 24;
const HEAD_CHARS = 12;
const TAIL_CHARS = 10;

const UNKNOWN_NAME = '-';

const FADE_MARK = { in: 'msu:preview.markFadeIn', out: 'msu:preview.markFadeOut' } as const;

export { MAX_CAPTION, HEAD_CHARS, TAIL_CHARS, UNKNOWN_NAME, FADE_MARK };
