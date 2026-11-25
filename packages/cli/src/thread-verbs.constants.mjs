/* @layer tooling-scripts @kind constants */
import { threadVerbNames } from '@drizztdourden08/brock-thread/cli';

const THREAD_VERBS = Object.freeze(new Set(threadVerbNames()));

const GITHUB_VERBS = Object.freeze(new Set(['release', 'pr', 'replay', 'publish']));

export { GITHUB_VERBS, THREAD_VERBS };
