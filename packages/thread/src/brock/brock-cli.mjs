/* @layer tooling-scripts @kind logic */
import { runThread as runCoreThread } from '../cli/run-thread.mjs';
import { runThreadBin as runCoreBin, runThreadCli as runCoreCli, threadVerbNames as coreVerbNames } from '../cli/run-thread-cli.mjs';
import { BROCK_LAYER } from './brock-layer.mjs';

/**
 * @param {string[]} argv the words after the program name
 * @returns {Promise<number>}
 */
const runThread = (argv) => runCoreThread(argv, BROCK_LAYER);

/**
 * @param {string[]} argv
 * @param {string} [cwd]
 * @returns {Promise<number | null>} the exit code, null for a foreign word
 */
const runThreadCli = (argv, cwd = process.cwd()) => runCoreCli(argv, cwd, BROCK_LAYER);

/**
 * @param {string[]} argv
 * @returns {Promise<number>} the exit code of the brock-thread bin
 */
const runThreadBin = (argv) => runCoreBin(argv, BROCK_LAYER);

const threadVerbNames = () => coreVerbNames(BROCK_LAYER);

export { runThread, runThreadBin, runThreadCli, threadVerbNames };
