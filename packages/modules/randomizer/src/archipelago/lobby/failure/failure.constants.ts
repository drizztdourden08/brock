/* @layer core @kind constants */
import type { PlayErrorCode } from '@drizztdourden08/archipelia-lobby-protocol';

const TOKEN_DEAD_CODES: PlayErrorCode[] = ['resume-invalid', 'refused', 'lobby-closed', 'lobby-not-found'];

export { TOKEN_DEAD_CODES };
