/* @layer tooling-scripts @kind logic */
import { runThread as runThreadOn, runThreadBin as runThreadBinOn, runThreadCli as runThreadCliOn, threadVerbNames as threadVerbNamesOf } from '@drizztdourden08/standards/thread/kit';
import { BROCK_LAYER } from './brock-layer.mjs';

/**
 * @param {string[]} argv the words after the program name
 * @returns {Promise<number>}
 */
const runThread = (argv) => runThreadOn(argv, BROCK_LAYER);

/**
 * @param {string[]} argv the words after the program name
 * @param {string} [cwd]
 * @returns {Promise<number | null>} the exit code, null for a foreign word
 */
const runThreadCli = (argv, cwd = process.cwd()) => runThreadCliOn(argv, cwd, BROCK_LAYER);

/**
 * @param {string[]} argv
 * @returns {Promise<number>} the exit code of the brock-thread bin
 */
const runThreadBin = (argv) => runThreadBinOn(argv, BROCK_LAYER);

const threadVerbNames = () => threadVerbNamesOf(BROCK_LAYER);

export { runThread, runThreadBin, runThreadCli, threadVerbNames };
