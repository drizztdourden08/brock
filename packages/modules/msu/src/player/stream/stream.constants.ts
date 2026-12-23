/* @layer core @kind constants */
const WAV_HEADER_BYTES = 44;
const WAV_PCM_FORMAT = 1;
const WAV_BITS_PER_SAMPLE = 16;

const PROBE_TIMEOUT_MS = 10000;

const HIGHEST_COMPRESSION_RATIO = 50;

const DECODED_CHANNELS = 2;

const MEDIA_TYPES: Readonly<Record<string, string>> = {
  aac: 'audio/aac', flac: 'audio/flac', m4a: 'audio/mp4', mp3: 'audio/mpeg', ogg: 'audio/ogg', opus: 'audio/ogg',
  wav: 'audio/wav', webm: 'audio/webm',
};

export {
  DECODED_CHANNELS, HIGHEST_COMPRESSION_RATIO, MEDIA_TYPES, PROBE_TIMEOUT_MS, WAV_BITS_PER_SAMPLE, WAV_HEADER_BYTES,
  WAV_PCM_FORMAT,
};
